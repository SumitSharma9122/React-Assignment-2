/**
 * Navbar.jsx
 * Navigation bar component displayed on all pages except the 404 page.
 * Contains links to Home, Browse Books, and Add Book pages.
 * Uses NavLink from React Router for active link styling.
 */
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar" id="main-navbar">
      {/* Brand/Logo section */}
      <div className="navbar-brand">
        <NavLink to="/" className="navbar-logo" id="navbar-logo">
          <span className="logo-icon">📚</span>
          <span className="logo-text">LibraryHub</span>
        </NavLink>
      </div>

      {/* Navigation links */}
      <ul className="navbar-links" id="navbar-links">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            id="nav-home"
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/books"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            id="nav-browse"
          >
            Browse Books
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/add-book"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            id="nav-add-book"
          >
            Add Book
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
