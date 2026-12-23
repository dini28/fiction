import { useRef, useState } from 'react';
import player from '../assets/images/join.webp';
import usePageTitle from '../hooks/usePageTitle';
import './LoginPage.css';

const EMPTY_FORM = { username: '', email: '', password: '' };
const MIN_PASSWORD_LENGTH = 8;

const validate = ({ username, email, password }, isJoining) => {
    const errors = {};
    if (isJoining && !username.trim()) errors.username = 'Choose a player name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email address.';
    if (!password) errors.password = 'Enter your password.';
    else if (isJoining && password.length < MIN_PASSWORD_LENGTH) {
        errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
    }
    return errors;
};

const Field = ({ name, label, error, children, ...inputProps }) => (
    <div className="login-field">
        <label htmlFor={`login-${name}`}>{label}</label>
        <div className="login-input">
            <input
                id={`login-${name}`}
                name={name}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `login-${name}-error` : undefined}
                {...inputProps}
            />
            {children}
        </div>
        {error && <p id={`login-${name}-error`} className="login-error">{error}</p>}
    </div>
);

const LoginPage = () => {
    const [isJoining, setIsJoining] = useState(false);
    const [form, setForm] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState({});
    const [isPasswordShown, setIsPasswordShown] = useState(false);
    const [isNoticeShown, setIsNoticeShown] = useState(false);
    const formRef = useRef(null);

    const title = isJoining ? 'Create account' : 'Sign in';
    usePageTitle(title);

    const handleChange = ({ target: { name, value } }) => {
        setForm(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: undefined }));
        setIsNoticeShown(false);
    };

    const switchMode = () => {
        setIsJoining(prev => !prev);
        setErrors({});
        setIsPasswordShown(false);
        setIsNoticeShown(false);
        setForm(prev => ({ ...prev, password: '' }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const fieldErrors = validate(form, isJoining);
        setErrors(fieldErrors);
        const [firstInvalid] = Object.keys(fieldErrors);
        if (firstInvalid) {
            setIsNoticeShown(false);
            formRef.current.elements[firstInvalid].focus();
            return;
        }
        // There is no account service yet: send `form` to it here once there is
        setForm(prev => ({ ...prev, password: '' }));
        setIsNoticeShown(true);
    };

    return (
        <main className="login-page">
            <div className="login-photo">
                <img src={player} alt="" />
            </div>

            <div className="login-panel">
                <h1>{title}</h1>

                <form ref={formRef} onSubmit={handleSubmit} noValidate>
                    {isJoining && (
                        <Field name="username" label="Player name" autoComplete="username"
                            value={form.username} onChange={handleChange} error={errors.username} />
                    )}
                    <Field name="email" label="Email" type="email" autoComplete="email"
                        value={form.email} onChange={handleChange} error={errors.email} />
                    <Field name="password" label="Password" type={isPasswordShown ? 'text' : 'password'}
                        autoComplete={isJoining ? 'new-password' : 'current-password'}
                        value={form.password} onChange={handleChange} error={errors.password}>
                        <button
                            type="button"
                            className="login-reveal"
                            aria-label={isPasswordShown ? 'Hide password' : 'Show password'}
                            onClick={() => setIsPasswordShown(prev => !prev)}
                        >
                            {isPasswordShown ? 'Hide' : 'Show'}
                        </button>
                    </Field>

                    <button type="submit" className="login-submit">{title}</button>

                    <div role="status">
                        {isNoticeShown && (
                            <p className="login-notice">
                                <strong>Accounts aren't open yet.</strong> Nothing you typed was sent or saved.
                            </p>
                        )}
                    </div>
                </form>

                <p className="login-switch">
                    {isJoining ? 'Already have an account?' : 'New to Fiction?'}{' '}
                    <button type="button" onClick={switchMode}>
                        {isJoining ? 'Sign in' : 'Create account'}
                    </button>
                </p>
            </div>
        </main>
    );
};

export default LoginPage;
