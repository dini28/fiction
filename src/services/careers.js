// Set VITE_CAREERS_EMAIL (see .env.example) to turn applications on.
const CAREERS_EMAIL = import.meta.env.VITE_CAREERS_EMAIL;

/** An email link for one role, or null while there is nowhere to send applications. */
export const getApplyLink = (jobTitle) =>
    CAREERS_EMAIL ? `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application: ${jobTitle}`)}` : null;
