/**
 * NotFound.jsx
 * 404 Page Not Found component.
 * Displayed when the user navigates to an undefined route.
 * Requirements:
 * - Displays the invalid route URL on the screen
 * - Does NOT include the Header/Navbar component
 * - Includes a link back to the Home page
 */
import { Link, useLocation } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  // Get the current location to display the invalid URL
  const location = useLocation();

  return (
    <div className="not-found-page" id="not-found-page">
      <div className="not-found-content">
        {/* Large 404 text with gradient */}
        <h1 className="not-found-code">404</h1>

        <h2 className="not-found-title">Page Not Found</h2>

        {/* Display the invalid URL the user tried to access */}
        <p className="not-found-url">
          The page <code className="invalid-url">{location.pathname}</code> does not exist.
        </p>

        <p className="not-found-message">
          Oops! It seems you've wandered into uncharted territory.
          The page you're looking for might have been moved or doesn't exist.
        </p>

        {/* Link back to the Home page */}
        <Link to="/" className="home-link" id="go-home-link">
          ← Go Back to Home
        </Link>
      </div>

      {/* Decorative elements */}
      <div className="not-found-decoration">
        <div className="lost-book">📚</div>
      </div>
    </div>
  );
};

export default NotFound;
