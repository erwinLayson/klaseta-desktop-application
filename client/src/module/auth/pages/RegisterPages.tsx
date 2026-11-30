import { NavLink } from "react-router-dom"
import { PasswordInput } from "../../../components/PasswordInput"
import "../styles/Registerpages.css"
import "../../../utils/styles/ButtonSpinner.css"

import { RegisterService } from "../service/"

export function RegisterPages() {
    const {
        handleRegisterSubmit,
        loading: isRegiterOngoing
    } = RegisterService()

    return (
        <div className="register-page flex min-h-screen w-full items-center justify-center p-4 sm:p-6">
            <form
                className="register-card grid w-full max-w-xl gap-4"
                onSubmit={handleRegisterSubmit}
            >
                <div className="register-header text-center">
                    <span className="register-brand-pill">
                        <span className="register-brand-dot" aria-hidden="true" />
                        Klaseta
                    </span>
                    <h1>Create Account</h1>
                    <p className="register-subtitle">Fill in your details to get started.</p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div className="register-field">
                        <label className="register-label" htmlFor="firstname">First Name</label>
                        <input className="register-input" type="text" name="firstname" id="firstname" placeholder="First name" />
                    </div>

                    <div className="register-field">
                        <label className="register-label" htmlFor="middlename">Middle Name</label>
                        <input className="register-input" type="text" name="middlename" id="middlename" placeholder="Middle name" />
                    </div>

                    <div className="register-field">
                        <label className="register-label" htmlFor="lastname">Last Name</label>
                        <input className="register-input" type="text" name="lastname" id="lastname" placeholder="Last name" />
                    </div>

                    <div className="register-field">
                        <label className="register-label" htmlFor="email">Email</label>
                        <input className="register-input" type="email" name="email" id="email" placeholder="you@school.edu" spellCheck={false} />
                    </div>

                    <div className="register-field">
                        <label className="register-label" htmlFor="username">Username</label>
                        <input className="register-input" type="text" name="username" id="username" placeholder="Username" spellCheck={false} />
                    </div>

                    <div className="register-field">
                        <label className="register-label" htmlFor="password">Password</label>
                        <PasswordInput inputClassName="register-input" />
                    </div>

                    <div className="register-field sm:col-span-2">
                        <label className="register-label" htmlFor="department">Department (optional)</label>
                        <input className="register-input" type="text" name="department" id="department" placeholder="Department" />
                    </div>
                </div>

                <div className="pt-1 text-center">
                    <button className="register-button" type="submit" disabled={isRegiterOngoing}>
                        {isRegiterOngoing ? (
                            <>
                                <span className="button-spinner" aria-hidden="true" />
                                <span>Signing Up</span>
                            </>
                        ) : (
                            <span>Sign Up</span>
                        )}
                    </button>
                </div>

                <div className="border-t border-[var(--color-border)] pt-3.5 text-center">
                    <NavLink className="register-switch-link" to="/login">
                        Already have an account? Sign in
                    </NavLink>
                </div>
            </form>
        </div>
    )
}
