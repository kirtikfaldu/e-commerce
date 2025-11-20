import React, { useState } from "react";


const LoginPopup = () => {
  const [isForgot, setIsForgot] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login__content">
      {!isForgot ? (
        // 🔒 Login Form
        <div className="login-form">
          <h3>Sign in</h3>
          <form method="post" action="/account/login">
            <div className="form-group">
              <label htmlFor="customerEmail" className="d-none">Email*</label>
              <input
                id="customerEmail"
                className="form-control"
                name="customer[email]"
                type="email"
                placeholder="Email*"
                required
                autoCorrect="off"
                autoCapitalize="off"
                autoFocus
              />
            </div>

            <div className="form-group form-group--password">
              <label htmlFor="customerPassword" className="d-none">Password*</label>
              <input
                id="customerPassword"
                className="form-control"
                name="customer[password]"
                type={showPassword ? "text" : "password"}
                placeholder="Password*"
                autoComplete="on"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <i className="feather-eye-off" />
                ) : (
                  <i className="feather-eye" />
                )}
              </button>
            </div>

            <div className="form-link">
              <a href="#!" onClick={() => setIsForgot(true)}>
                Lost your password?
              </a>
            </div>

            <div className="form-button">
              <input type="submit" className="btn btn-primary" value="Sign In" />
              <div className="register-account">
                <a href="/account/register">Create your account</a>
              </div>
            </div>
          </form>
        </div>
      ) : (
        // 🔁 Reset Password Form
        <div className="recover-password">
          <h2 className="recover-password__heading">Reset your password</h2>
          <p className="recover-password__summary">
            We will send you an email to reset your password.
          </p>
          <form method="post" action="/account/recover">
            <div className="form-group">
              <label htmlFor="recoverEmail" className="d-none">Email*</label>
              <input
                id="recoverEmail"
                className="form-control"
                type="email"
                name="email"
                placeholder="Email*"
                required
              />
            </div>

            <div className="form-button">
              <input type="submit" className="btn btn-primary" value="Submit" />
            </div>

            <div className="form-link">
              <a href="#!" onClick={() => setIsForgot(false)}>
                Cancel
              </a>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default LoginPopup;
