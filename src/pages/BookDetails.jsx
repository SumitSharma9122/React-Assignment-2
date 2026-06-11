/**
 * BookDetails.jsx
 * Book Details page component.
 * Displays detailed information about a single selected book.
 * Uses dynamic routing with useParams to get the book ID from the URL.
 * Shows book title, author, description, rating, and category.
 * Includes a "Back to Browse" button to return to the Browse Books page.
 */
import { useSelector } from 'react-redux';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './BookDetails.css';

const BookDetails = () => {
  // Get the book ID from the URL parameters
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the specific book by ID from the Redux store
  const book = useSelector((state) =>
    state.books.booksList.find((b) => b.id === Number(id))
  );

  /**
   * renderStars - Renders an interactive star rating display.
   * @param {number} rating - The book's numeric rating
   * @returns {JSX.Element[]} Array of star span elements
   */
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars.push(<span key={i} className="star filled">★</span>);
      } else if (i === Math.ceil(rating) && rating % 1 >= 0.5) {
        stars.push(<span key={i} className="star half">★</span>);
      } else {
        stars.push(<span key={i} className="star empty">☆</span>);
      }
    }
    return stars;
  };

  // If the book is not found, display a message
  if (!book) {
    return (
      <div className="book-details-page" id="book-details-page">
        <div className="book-not-found">
          <span className="not-found-icon">📖</span>
          <h2>Book Not Found</h2>
          <p>The book you are looking for does not exist in our collection.</p>
          <Link to="/books" className="back-to-browse" id="back-to-browse">
            ← Back to Browse Books
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="book-details-page" id="book-details-page">
      <div className="details-container">
        {/* Book cover section */}
        <div className="details-cover" id="details-cover">
          <img
            src={book.cover}
            alt={`Cover of ${book.title}`}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          {/* Category badge */}
          <span className="details-category">{book.category}</span>
        </div>

        {/* Book information section */}
        <div className="details-info" id="details-info">
          <h1 className="details-title">{book.title}</h1>
          <p className="details-author">by {book.author}</p>

          {/* Rating display */}
          <div className="details-rating">
            <div className="stars-container">{renderStars(book.rating)}</div>
            <span className="rating-value">{book.rating} / 5.0</span>
          </div>

          {/* Description section */}
          <div className="details-description-section">
            <h3 className="details-label">Description</h3>
            <p className="details-description">{book.description}</p>
          </div>

          {/* Additional info */}
          <div className="details-meta">
            <div className="meta-item">
              <span className="meta-label">Category</span>
              <span className="meta-value">{book.category}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Rating</span>
              <span className="meta-value">{book.rating} ★</span>
            </div>
          </div>

          {/* Back to Browse button */}
          <div className="details-actions">
            <button
              onClick={() => navigate('/books')}
              className="back-to-browse"
              id="back-to-browse"
            >
              ← Back to Browse Books
            </button>
            <Link
              to={`/books/${book.category}`}
              className="browse-category-link"
              id="browse-category-link"
            >
              More in {book.category}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
