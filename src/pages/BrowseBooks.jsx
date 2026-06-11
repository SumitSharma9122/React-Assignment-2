/**
 * BrowseBooks.jsx
 * Browse Books page component.
 * Displays all books with filtering by category (via dynamic routing)
 * and a search bar to filter by title or author.
 * Uses useParams to read the category from the URL and dynamic routing
 * (e.g., /books/Fiction, /books/Sci-Fi) to filter books.
 */
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import BookCard from '../components/BookCard';
import './BrowseBooks.css';

const BrowseBooks = () => {
  // Get the category parameter from the URL (dynamic routing)
  const { category } = useParams();

  // Local state for search query
  const [searchQuery, setSearchQuery] = useState('');

  // Get all books from Redux store
  const books = useSelector((state) => state.books.booksList);

  // Available categories extracted from the books data
  const categories = ['All', ...new Set(books.map((book) => book.category))];

  /**
   * Filter books based on the active category and search query.
   * Category filtering uses the URL parameter (dynamic routing).
   * Search filtering matches against both title and author (case-insensitive).
   */
  const filteredBooks = books.filter((book) => {
    // Category filter: if a category is selected via URL, filter by it
    const matchesCategory = !category || category === 'All' || book.category === category;

    // Search filter: match against title or author
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="browse-page" id="browse-page">
      {/* Page header */}
      <div className="browse-header">
        <h1 className="browse-title">
          {category && category !== 'All' ? `${category} Books` : 'Browse All Books'}
        </h1>
        <p className="browse-subtitle">
          {category && category !== 'All'
            ? `Showing ${filteredBooks.length} book${filteredBooks.length !== 1 ? 's' : ''} in ${category}`
            : `Explore our collection of ${filteredBooks.length} book${filteredBooks.length !== 1 ? 's' : ''}`}
        </p>
      </div>

      {/* Search bar for filtering by title or author */}
      <div className="search-container" id="search-container">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            id="search-input"
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {/* Clear search button */}
          {searchQuery && (
            <button
              className="search-clear"
              id="search-clear"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Category filter buttons using dynamic routing links */}
      <div className="category-filters" id="category-filters">
        {categories.map((cat) => (
          <Link
            to={cat === 'All' ? '/books' : `/books/${cat}`}
            className={`category-filter-btn ${
              (cat === 'All' && !category) || category === cat ? 'active' : ''
            }`}
            key={cat}
            id={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {cat}
          </Link>
        ))}
      </div>

      {/* Books grid or empty state */}
      {filteredBooks.length > 0 ? (
        <div className="books-grid" id="books-grid">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="empty-state" id="empty-state">
          <span className="empty-icon">📭</span>
          <h3>No books found</h3>
          <p>Try adjusting your search or filter criteria.</p>
          <Link to="/books" className="reset-link" id="reset-filters">
            View All Books
          </Link>
        </div>
      )}
    </div>
  );
};

export default BrowseBooks;
