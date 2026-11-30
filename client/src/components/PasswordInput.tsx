import { useState } from "react"
import { FiEye, FiEyeOff } from "react-icons/fi"
import "../utils/styles/PasswordInput.css"

type PasswordInputProps = {
    id?: string;
    name?: string;
    placeholder?: string;
    inputClassName: string;
}

export function PasswordInput({
    id = "password",
    name = "password",
    placeholder = "*********",
    inputClassName
}: PasswordInputProps) {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div className="password-input-wrapper">
            <input
                className={inputClassName}
                type={isVisible ? "text" : "password"}
                name={name}
                placeholder={placeholder}
                id={id}
            />
            <button
                className="password-toggle"
                type="button"
                onClick={() => setIsVisible((visible) => !visible)}
                aria-label={isVisible ? "Hide password" : "Show password"}
                aria-pressed={isVisible}
            >
                {isVisible ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
            </button>
        </div>
    );
}
