// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { login, signup } from "./authApi.js";

function jsonResponse(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
}

describe("auth API", () => {
  let fetchMock;

  beforeEach(() => {
    fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("gets a CSRF token and sends it with signup credentials", async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ token: "csrf-token" }))
      .mockResolvedValueOnce(
        jsonResponse({ message: "Account created." }, 201),
      );

    await signup({
      email: "customer@example.com",
      password: "correct-horse-battery",
    });

    expect(fetchMock).toHaveBeenNthCalledWith(1, "/api/auth/csrf", {
      credentials: "include",
    });
    expect(fetchMock).toHaveBeenNthCalledWith(2, "/api/auth/signup", {
      credentials: "include",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": "csrf-token",
      },
      body: JSON.stringify({
        email: "customer@example.com",
        password: "correct-horse-battery",
      }),
    });
  });

  it("surfaces the API login error message", async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ token: "csrf-token" }))
      .mockResolvedValueOnce(
        jsonResponse({ message: "Email or password is incorrect." }, 401),
      );

    await expect(
      login({ email: "customer@example.com", password: "wrong-password" }),
    ).rejects.toThrow("Email or password is incorrect.");
  });
});
