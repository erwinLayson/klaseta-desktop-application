import { NavLink } from "react-router-dom"
import { PasswordInput } from "../components/PasswordInput"
import "../styles/Registerpages.css"

import {RegisterService} from "../services/register.service"

export function RegisterPages() {
    const {
        handleRegisterSubmit,
        loading: isRegiterOngoing
    } = RegisterService()

    return(
        <div className="flex h-screen w-full justify-center items-center p-4">
            <form 
                className="grid gap-4 w-full max-w-2xl"
                onSubmit={handleRegisterSubmit}
                >
                <div className="register-header block text-center">
                    <h1>Sign Up</h1>
                </div>

                <div className="grid grid-cols-2 gap-4">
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
                        <input className="register-input" type="email" name="email" id="email" placeholder="email" />
                    </div>

                    <div className="register-field">
                        <label className="register-label" htmlFor="username">username</label>
                        <input className="register-input" type="text" name="username" id="username" placeholder="username" />
                    </div>

                    <div className="register-field">
                        <label className="register-label" htmlFor="password">Password</label>
                        <PasswordInput inputClassName="register-input" />
                    </div>

                    <div className="register-field">
                        <label className="register-label" htmlFor="department">Department (optional)</label>
                        <input className="register-input" type="text" name="department" id="department" placeholder="Department" />
                    </div>
                </div>

                <div className="block text-center">
                    <button className="register-button" type="submit" disabled={isRegiterOngoing}>
                        {isRegiterOngoing ? (
                            <>
                                <span className="button-spinner" aria-hidden="true" />
                                <p>Signing Up</p>
                            </>
                        ) : (
                            <p>Sign up</p>
                        )}
                    </button>
                </div>

                <div className="block text-center">
                    <NavLink className="register-switch-link" to="/login">
                        Already have an account? Sign in
                    </NavLink>
                </div>
            </form>
        </div>
    )
}
