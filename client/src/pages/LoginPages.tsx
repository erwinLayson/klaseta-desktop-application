import { NavLink } from "react-router-dom"
import { PasswordInput } from "../components/PasswordInput"
import { LoginPagesService } from "../services/Login.service"
import "../styles/Loginpages.css"
import "../styles/ButtonSpinner.css"

export function LoginPages() {
    const {
        handleLoginSubmit,
        loading: isSigningIn
    } = LoginPagesService();

    return (
        <div className="login-page flex min-h-screen w-full items-center justify-center p-4 sm:p-6">
            <form
                onSubmit={handleLoginSubmit}
                className="login-card grid w-full max-w-md gap-4"
            >
                <div className="login-header text-center">
                    <span className="login-brand-pill">
                        <span className="login-brand-dot" aria-hidden="true" />
                        Klaseta
                    </span>
                    <h1>Sign In</h1>
                    <p className="login-subtitle">Welcome back! Please enter your details.</p>
                </div>

                <div className="login-field">
                    <label className="login-label" htmlFor="email">Email</label>
                    <input
                        className="login-input"
                        type="email"
                        name="email"
                        placeholder="you@school.edu"
                        id="email"
                        autoComplete="username"
                        spellCheck={false}
                    />
                </div>

                <div className="login-field">
                    <label className="login-label" htmlFor="password">Password</label>
                    <PasswordInput inputClassName="login-input" />
                </div>

                <div className="pt-1 text-center">
                    <button
                        className="login-button"
                        type="submit"
                        disabled={isSigningIn}
                    >
                        {isSigningIn ? (
                            <>
                                <span className="button-spinner" aria-hidden="true" />
                                <span>Signing In</span>
                            </>
                        ) : (
                            <span>Sign In</span>
                        )}
                    </button>
                </div>

                <div className="border-t border-[var(--color-border)] pt-3.5 text-center">
                    <NavLink className="login-switch-link" to="/register">
                        Don&apos;t have an account? Sign up
                    </NavLink>
                </div>
            </form>
        </div>
    );
}
