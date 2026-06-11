/**
 * Home.jsx
 * Home page / Landing page component.
 * Displays a welcome hero section, book categories, and a grid of popular books.
 * Categories link to the Browse Books page filtered by that category.
 */
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import BookCard from '../components/BookCard';
import './Home.css';

const Home = () => {
  // Get all books from Redux store
  const books = useSelector((state) => state.books.booksList);

  // Filter to only show popular books on the home page
  const popularBooks = books.filter((book) => book.popular);

  // Book categories with icons and descriptions for the category cards
  const categories = [
    { name: 'Fiction', icon: '📖', desc: 'Explore imaginative worlds' },
    { name: 'Non-Fiction', icon: '📰', desc: 'Discover real stories' },
    { name: 'Sci-Fi', icon: '🚀', desc: 'Journey to the future' },
    { name: 'Fantasy', icon: '🧙', desc: 'Enter magical realms' },
  ];

  return (
    <div className="home-page" id="home-page">
      {/* Hero Section with welcome message */}
      <section className="hero-section" id="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="gradient-text">LibraryHub</span>
          </h1>
          <p className="hero-subtitle">
            Your gateway to infinite knowledge. Discover, explore, and manage your personal library
            with thousands of curated books across every genre.
          </p>
          <div className="hero-actions">
            <Link to="/books" className="hero-btn primary" id="hero-browse-btn">
              Browse Collection
            </Link>
            <Link to="/add-book" className="hero-btn secondary" id="hero-add-btn">
              Add a Book
            </Link>
          </div>
        </div>

        {/* Decorative animated background elements */}
        <div className="hero-decoration">
          <div className="floating-book book-1">📕</div>
          <div className="floating-book book-2">📗</div>
          <div className="floating-book book-3">📘</div>
          <div className="floating-book book-4">📙</div>
        </div>
      </section>

      {/* Book Categories Section */}
      <section className="categories-section" id="categories-section">
        <h2 className="section-title">Book Categories</h2>
        <p className="section-subtitle">Browse books by your favorite genre</p>
        <div className="categories-grid">
          {categories.map((cat) => (
            <Link
              to={`/books/${cat.name}`}
              className="category-card"
              key={cat.name}
              id={`category-${cat.name.toLowerCase()}`}
            >
              <span className="category-icon">{cat.icon}</span>
              <h3 className="category-name">{cat.name}</h3>
              <p className="category-desc">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Books Section */}
      <section className="popular-section" id="popular-section">
        <h2 className="section-title">Popular Books</h2>
        <p className="section-subtitle">Most loved titles from our collection</p>
        <div className="books-grid">
          {popularBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
        {/* Link to view the full collection */}
        <div className="view-all-container">
          <Link to="/books" className="view-all-link" id="view-all-books">
            View All Books →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
