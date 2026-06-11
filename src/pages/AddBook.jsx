/**
 * AddBook.jsx
 * Add Book page component.
 * Provides a form for adding a new book to the library.
 * Uses Redux (dispatch addBook action) to manage the books list state.
 * Implements form validation to ensure all fields are correctly filled.
 * After successful submission, redirects to the Browse Books page
 * where the newly added book appears at the beginning.
 */
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addBook } from '../store/booksSlice';
import './AddBook.css';

const AddBook = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Form state for all book fields
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    rating: '',
    description: '',
    cover: '',
  });

  // Validation errors state
  const [errors, setErrors] = useState({});

  // Success animation state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Available categories for the dropdown
  const categories = ['Fiction', 'Non-Fiction', 'Sci-Fi', 'Fantasy'];

  /**
   * handleChange - Updates form field values in state.
   * Clears the error for the changed field when the user starts typing.
   * @param {Event} e - The input change event
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear the error for the field being edited
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  /**
   * validateForm - Validates all form fields before submission.
   * Checks that required fields are filled and rating is within valid range.
   * @returns {boolean} True if the form is valid, false otherwise
   */
  const validateForm = () => {
    const newErrors = {};

    // Title validation: must not be empty
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    // Author validation: must not be empty
    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    }

    // Category validation: must select a category
    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    // Rating validation: must be a number between 1 and 5
    if (!formData.rating) {
      newErrors.rating = 'Rating is required';
    } else if (isNaN(formData.rating) || formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Rating must be between 1 and 5';
    }

    // Description validation: must not be empty
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Return true if no errors
  };

  /**
   * handleSubmit - Handles form submission.
   * Validates the form, dispatches the addBook Redux action,
   * and navigates to the Browse Books page on success.
   * @param {Event} e - The form submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);

      // Dispatch the addBook action to Redux store
      dispatch(
        addBook({
          title: formData.title.trim(),
          author: formData.author.trim(),
          category: formData.category,
          rating: parseFloat(formData.rating),
          description: formData.description.trim(),
          cover: formData.cover.trim() || 'https://covers.openlibrary.org/b/id/7222246-L.jpg',
        })
      );

      // Brief delay for the success animation, then redirect
      setTimeout(() => {
        navigate('/books'); // Redirect to Browse Books page
      }, 600);
    }
  };

  return (
    <div className="add-book-page" id="add-book-page">
      <div className="form-container">
        {/* Page header */}
        <div className="form-header">
          <h1 className="form-title">Add a New Book</h1>
          <p className="form-subtitle">Share a book with our community library</p>
        </div>

        {/* Add Book form */}
        <form onSubmit={handleSubmit} className={`book-form ${isSubmitting ? 'submitting' : ''}`} id="add-book-form">
          {/* Title field */}
          <div className={`form-group ${errors.title ? 'error' : ''}`}>
            <label htmlFor="title" className="form-label">
              Book Title <span className="required">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-input"
              placeholder="Enter the book title"
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          {/* Author field */}
          <div className={`form-group ${errors.author ? 'error' : ''}`}>
            <label htmlFor="author" className="form-label">
              Author <span className="required">*</span>
            </label>
            <input
              type="text"
              id="author"
              name="author"
              className="form-input"
              placeholder="Enter the author's name"
              value={formData.author}
              onChange={handleChange}
            />
            {errors.author && <span className="error-message">{errors.author}</span>}
          </div>

          {/* Category and Rating fields in a row */}
          <div className="form-row">
            {/* Category dropdown */}
            <div className={`form-group ${errors.category ? 'error' : ''}`}>
              <label htmlFor="category" className="form-label">
                Category <span className="required">*</span>
              </label>
              <select
                id="category"
                name="category"
                className="form-input form-select"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && <span className="error-message">{errors.category}</span>}
            </div>

            {/* Rating field */}
            <div className={`form-group ${errors.rating ? 'error' : ''}`}>
              <label htmlFor="rating" className="form-label">
                Rating (1-5) <span className="required">*</span>
              </label>
              <input
                type="number"
                id="rating"
                name="rating"
                className="form-input"
                placeholder="e.g., 4.5"
                min="1"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={handleChange}
              />
              {errors.rating && <span className="error-message">{errors.rating}</span>}
            </div>
          </div>

          {/* Cover URL field (optional) */}
          <div className="form-group">
            <label htmlFor="cover" className="form-label">
              Cover Image URL <span className="optional">(optional)</span>
            </label>
            <input
              type="text"
              id="cover"
              name="cover"
              className="form-input"
              placeholder="https://example.com/cover.jpg"
              value={formData.cover}
              onChange={handleChange}
            />
          </div>

          {/* Description field */}
          <div className={`form-group ${errors.description ? 'error' : ''}`}>
            <label htmlFor="description" className="form-label">
              Description <span className="required">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              className="form-input form-textarea"
              placeholder="Write a brief description of the book..."
              rows="5"
              value={formData.description}
              onChange={handleChange}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          {/* Submit button */}
          <button type="submit" className="submit-btn" id="submit-book-btn" disabled={isSubmitting}>
            {isSubmitting ? (
              <span className="submit-loading">
                <span className="spinner"></span> Adding Book...
              </span>
            ) : (
              '📚 Add Book to Library'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
