import { Link } from "react-router-dom";
export default function PageNotFound() {
    return <main className="mb-page"><section className="mb-panel mb-empty"><span className="mb-eyebrow">ERROR 404</span><h1>Page not found</h1><p>We couldn't find the page you were looking for.</p><Link className="mb-btn" to="/">Return home</Link></section></main>;
}
