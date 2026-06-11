/**
 * BookCard.jsx
 * Reusable card component for displaying book information.
 * Shows the book cover, title, author, category, rating, and a "View Details" link.
 * Used on both the Home page (popular books) and Browse Books page.
 */
import { Link } from 'react-router-dom';
import './BookCard.css';

const BookCard = ({ book }) => {
  /**
   * renderStars - Renders star rating display.
   * Converts a numeric rating (e.g., 4.5) into filled and empty star characters.
   * @param {number} rating - The book's rating out of 5
   * @returns {string} Star characters representing the rating
   */
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let stars = '★'.repeat(fullStars);
    if (hasHalf) stars += '½';
    stars += '☆'.repeat(5 - fullStars - (hasHalf ? 1 : 0));
    return stars;
  };

  return (
    <div className="book-card" id={`book-card-${book.id}`}>
      {/* Book cover image with fallback gradient */}
      <div className="book-card-cover">
        <img
          src={book.cover}
          alt={`Cover of ${book.title}`}
          loading="lazy"
          onError={(e) => {
            // Fallback: hide broken image and show gradient background
            e.target.style.display = 'none';
          }}
        />
        {/* Category badge displayed on the card */}
        <span className="book-card-category">{book.category}</span>
      </div>

      {/* Book information section */}
      <div className="book-card-info">
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">by {book.author}</p>

        {/* Rating display with stars */}
        <div className="book-card-rating">
          <span className="stars">{renderStars(book.rating)}</span>
          <span className="rating-number">{book.rating}</span>
        </div>

        {/* Link to the Book Details page */}
        <Link to={`/books/details/${book.id}`} className="view-details-btn" id={`view-details-${book.id}`}>
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default BookCard;
