import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => (
    <main className="not-found">
        {/* The host answers every address with a 200, so tell search engines not to list this one */}
        <meta name="robots" content="noindex" />
        <p className="not-found-code" aria-hidden="true">404</p>
        <div className="not-found-body">
            <div>
                <h1>Page not found</h1>
                <p>The link may be old, or the address may have a typo.</p>
            </div>
            <Link to="/" className="not-found-home">Back to home</Link>
        </div>
    </main>
);

export default NotFound;
