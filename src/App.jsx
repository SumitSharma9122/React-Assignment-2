/**
 * App.jsx
 * Main application component.
 * Sets up React Router with all application routes.
 * The Navbar is displayed on all pages EXCEPT the 404 page.
 * 
 * Route Structure:
 * - "/" → Home page (landing page with welcome, categories, popular books)
 * - "/books" → Browse Books page (all books)
 * - "/books/:category" → Browse Books filtered by category (dynamic routing)
 * - "/books/details/:id" → Book Details page (dynamic route for individual book)
 * - "/add-book" → Add Book page (form with Redux state management)
 * - "*" → 404 Not Found page (no Navbar, shows invalid URL)
 */
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BrowseBooks from './pages/BrowseBooks';
import BookDetails from './pages/BookDetails';
import AddBook from './pages/AddBook';
import NotFound from './pages/NotFound';
import './App.css';

/**
 * Layout component that wraps pages with the Navbar.
 * Only pages inside this layout will show the Navbar.
 * The 404 page is rendered outside this layout (no Navbar).
 */
const Layout = () => (
  <>
    <Navbar />
    <main className="main-content">
      <Outlet />
    </main>
  </>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Routes WITH Navbar (wrapped in Layout) */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<BrowseBooks />} />
          <Route path="/books/:category" element={<BrowseBooks />} />
          <Route path="/books/details/:id" element={<BookDetails />} />
          <Route path="/add-book" element={<AddBook />} />
        </Route>

        {/* 404 route WITHOUT Navbar */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
