package com.flykraft.auth;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;

import java.nio.charset.StandardCharsets;
import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.flykraft.auth.dto.LoginRequest;
import com.flykraft.auth.dto.SignupRequest;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private AccountRepository accountRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private AuthenticationManager authenticationManager;

    private AuthService authService;

    @BeforeEach
    void setUp() {
        authService = new AuthService(accountRepository, passwordEncoder, authenticationManager);
    }

    @Test
    void registerNormalizesEmailAndStoresOnlyEncodedPassword() {
        String password = "correct-horse-battery";
        given(accountRepository.existsByEmail("person@example.com")).willReturn(false);
        given(passwordEncoder.encode(password)).willReturn("encoded-password");
        given(accountRepository.saveAndFlush(any(Account.class)))
                .willAnswer(invocation -> invocation.getArgument(0));

        authService.register(new SignupRequest(" Person@Example.com ", password));

        ArgumentCaptor<Account> accountCaptor = ArgumentCaptor.forClass(Account.class);
        verify(accountRepository).saveAndFlush(accountCaptor.capture());
        assertEquals("person@example.com", accountCaptor.getValue().getEmail());
        assertEquals("encoded-password", accountCaptor.getValue().getPasswordHash());
    }

    @Test
    void registerRejectsExistingEmailBeforeEncodingPassword() {
        given(accountRepository.existsByEmail("person@example.com")).willReturn(true);

        assertThrows(EmailAlreadyUsedException.class,
                () -> authService.register(new SignupRequest("person@example.com", "correct-horse-battery")));

        verifyNoInteractions(passwordEncoder);
        verify(accountRepository, never()).saveAndFlush(any(Account.class));
    }

    @Test
    void registerRejectsPasswordsThatExceedBcryptByteLimit() {
        given(accountRepository.existsByEmail("person@example.com")).willReturn(false);
        String multibytePassword = "é".repeat(37);
        assertEquals(74, multibytePassword.getBytes(StandardCharsets.UTF_8).length);

        assertThrows(InvalidPasswordException.class,
                () -> authService.register(new SignupRequest("person@example.com", multibytePassword)));

        verifyNoInteractions(passwordEncoder);
        verify(accountRepository, never()).saveAndFlush(any(Account.class));
    }

    @Test
    void authenticateNormalizesEmailBeforeDelegatingToSpringSecurity() {
        Authentication expected = new UsernamePasswordAuthenticationToken(
                "person@example.com", null, List.of());
        given(authenticationManager.authenticate(any(Authentication.class))).willReturn(expected);

        Authentication result = authService.authenticate(new LoginRequest(" Person@Example.com ", "password"));

        assertEquals(expected, result);
        verify(authenticationManager).authenticate(any(Authentication.class));
    }
}
