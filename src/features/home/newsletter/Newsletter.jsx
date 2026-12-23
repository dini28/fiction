import { useEffect, useRef, useState } from 'react';
import { isNewsletterOpen, subscribe } from '../../../services/newsletter';
import { socialLinks } from '../../../data/socialLinks';
import './Newsletter.css';

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const SignupForm = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle | sending | done
    const [error, setError] = useState('');
    const inputRef = useRef(null);
    const doneRef = useRef(null);
    // A ref updates at once, so a fast second submit can't slip through before the re-render
    const isSendingRef = useRef(false);

    // The form is replaced by the confirmation, so move focus there with it
    useEffect(() => {
        if (status === 'done') doneRef.current?.focus();
    }, [status]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSendingRef.current) return;

        const address = email.trim();
        if (!isValidEmail(address)) {
            setError('Enter an email address like name@example.com.');
            inputRef.current.focus();
            return;
        }

        isSendingRef.current = true;
        setError('');
        setStatus('sending');
        try {
            await subscribe(address);
            setEmail(address);
            setStatus('done');
        } catch {
            setStatus('idle');
            setError('Your email wasn’t saved. Please try again in a minute.');
        } finally {
            isSendingRef.current = false;
        }
    };

    if (status === 'done') {
        return (
            <p className="newsletter-notice" ref={doneRef} tabIndex={-1}>
                <strong>You’re signed up.</strong> Drop alerts will go to {email}.
            </p>
        );
    }

    return (
        <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="newsletter-email">Email address</label>
            <div className="newsletter-field">
                <input
                    ref={inputRef}
                    id="newsletter-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby="newsletter-error"
                    required
                />
                <button type="submit" aria-disabled={status === 'sending'}>
                    {status === 'sending' ? 'Signing up…' : 'Sign up'}
                </button>
            </div>
            <p id="newsletter-error" className="newsletter-error" role="alert">{error}</p>
        </form>
    );
};

const Newsletter = () => (
    <section className="newsletter" id="newsletter" aria-labelledby="newsletter-title">
        <div className="newsletter-inner">
            <div>
                <h2 id="newsletter-title">Get the drops</h2>
                <p className="newsletter-desc">Season launches, raid nights, and Armory releases by email.</p>
            </div>

            {isNewsletterOpen ? (
                <SignupForm />
            ) : (
                <p className="newsletter-notice">
                    <strong>Email signups aren’t open yet.</strong> Until then, we announce every drop on{' '}
                    <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer">Discord</a>.
                </p>
            )}
        </div>
    </section>
);

export default Newsletter;
