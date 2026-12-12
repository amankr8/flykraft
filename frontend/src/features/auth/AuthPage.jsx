import { useState } from "react";

import Brand from "../../shared/Brand.jsx";
import { login, signup } from "./authApi.js";

export default function AuthPage({ mode }) {
  const signingUp = mode === "signup";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const accountCreated =
    !signingUp &&
    new URLSearchParams(window.location.search).get("created") === "1";

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (signingUp) {
        await signup({ email, password });
        window.location.assign("/login?created=1");
      } else {
        await login({ email, password });
        window.location.assign("/");
      }
    } catch (requestError) {
      setError(
        requestError.message ||
          "We couldn’t reach the server. Please try again in a moment.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-panel">
        <header className="auth-header">
          <Brand />
          <a className="back-link" href="/">
            ← Back to home
          </a>
        </header>
        <div className="auth-form-wrap">
          <p className="eyebrow">YOUR NEXT IDEA STARTS HERE</p>
          <h1>
            {signingUp ? (
              <>
                Make room for
                <br />
                <em>what’s next.</em>
              </>
            ) : (
              <>
                Welcome
                <br />
                <em>back.</em>
              </>
            )}
          </h1>
          <p className="auth-intro">
            {signingUp
              ? "Create an account to start bringing your ideas to life."
              : "Sign in to pick up where your next project begins."}
          </p>
          {accountCreated && (
            <p className="form-success" role="status">
              Your account is ready. Log in to continue.
            </p>
          )}
          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={signingUp ? "new-password" : "current-password"}
              placeholder={
                signingUp ? "At least 12 characters" : "Enter your password"
              }
              minLength={signingUp ? 12 : undefined}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button
              className="button button-dark submit-button"
              type="submit"
              disabled={busy}
            >
              {busy ? "Please wait…" : signingUp ? "Create account" : "Log in"}{" "}
              <span aria-hidden="true">↗</span>
            </button>
          </form>
          <p className="auth-switch">
            {signingUp ? "Already have an account?" : "New to Flykraft?"}{" "}
            <a href={signingUp ? "/login" : "/signup"}>
              {signingUp ? "Log in" : "Create an account"}
            </a>
          </p>
          <p className="auth-footnote">
            {signingUp
              ? "By creating an account, you agree to our terms and privacy policy."
              : "Your account is where good ideas get moving."}
          </p>
        </div>
        <div className="auth-bottom">
          <span>Ideas take shape here.</span>
          <span>© 2026 Flykraft</span>
        </div>
      </section>
      <aside className="auth-art">
        <div className="auth-art-copy">
          <span className="eyebrow">MADE FOR WHAT’S NEXT</span>
          <p>
            Small idea.
            <br />
            Big <em>possibility.</em>
          </p>
          <span className="auth-art-caption">
            A new way to make
            <br />
            something your own.
          </span>
        </div>
        <div className="auth-orbit" />
        <div className="auth-piece">
          <div />
          <i />
        </div>
        <span className="auth-coordinate">
          12° 58' 12.0" N<br />
          77° 35' 36.0" E
        </span>
      </aside>
    </main>
  );
}
