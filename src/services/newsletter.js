// Set VITE_NEWSLETTER_URL (see .env.example) to turn signups on.
// The address receives a POST with a JSON body, { "email": "name@example.com" },
// and must answer with a 2xx status once the address is saved.
const SIGNUP_URL = import.meta.env.VITE_NEWSLETTER_URL;
const TIMEOUT_MS = 10_000;

export const isNewsletterOpen = Boolean(SIGNUP_URL);

/** Resolves only when the service confirms it saved the address. */
export const subscribe = async (email) => {
    const response = await fetch(SIGNUP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email }),
        signal: AbortSignal.timeout(TIMEOUT_MS)
    });
    if (!response.ok) throw new Error(`Newsletter signup failed with status ${response.status}`);
};
