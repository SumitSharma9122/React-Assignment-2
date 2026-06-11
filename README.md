# 📚 Online Library System - React Assignment 2

An online library management system built with **React + Vite**. Browse, search, and manage your personal book collection with a beautiful, responsive interface.

## 🚀 Features

- **Home Page**: Welcome landing page with book categories and popular books displayed as cards
- **Browse Books**: Filter books by category using dynamic routing, search by title or author
- **Book Details**: Detailed view for each book with title, author, description, and rating
- **Add Book**: Form to add new books with validation, powered by Redux state management
- **404 Page**: Custom "Page Not Found" page displaying the invalid URL with a link back to Home
- **Responsive Design**: Fully responsive across all screen sizes

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing with dynamic routes
- **Redux Toolkit** - Global state management for the books list
- **React Redux** - React bindings for Redux
- **CSS** - Custom styling with glassmorphism design, animations, and dark theme

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx       # Navigation bar (Home, Browse, Add Book links)
│   ├── Navbar.css
│   ├── BookCard.jsx     # Book card component used in grids
│   └── BookCard.css
├── pages/               # Page components
│   ├── Home.jsx         # Landing page with categories and popular books
│   ├── Home.css
│   ├── BrowseBooks.jsx  # Browse & filter books by category/search
│   ├── BrowseBooks.css
│   ├── BookDetails.jsx  # Detailed book view (dynamic route)
│   ├── BookDetails.css
│   ├── AddBook.jsx      # Add book form with validation
│   ├── AddBook.css
│   ├── NotFound.jsx     # 404 page (no Navbar, shows invalid URL)
│   └── NotFound.css
├── store/               # Redux state management
│   ├── store.js         # Redux store configuration
│   └── booksSlice.js    # Books slice with initial data and reducers
├── App.jsx              # Main app with React Router setup
├── App.css              # Global styles and design tokens
├── main.jsx             # Entry point with Redux Provider
└── index.css            # Base CSS reset
```

## 🏃 How to Run

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd react-assignment-2
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be output to the `dist/` directory.

## 📖 Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Landing page with welcome message, categories, and popular books |
| `/books` | Browse Books | All books with search and category filters |
| `/books/:category` | Browse Books (filtered) | Books filtered by selected category |
| `/books/details/:id` | Book Details | Detailed information about a specific book |
| `/add-book` | Add Book | Form to add a new book to the library |
| `*` | 404 Not Found | Displayed for any undefined route |

## 🎨 Design Features

- Dark theme with glassmorphism UI elements
- Gradient text and animated hover effects
- Premium typography with Google Fonts (Inter & Playfair Display)
- Smooth page transitions and micro-animations
- Custom scrollbar styling
- Fully responsive layout

## 📝 Notes

- The project uses **dummy data** for the book collection (defined in `booksSlice.js`)
- **Redux Toolkit** is used for state management - new books are added to the Redux store
- After adding a book, users are redirected to the Browse Books page where the new book appears at the beginning
- The 404 page intentionally does **not** include the Navbar component and displays the invalid URL
- Book cover images are fetched from Open Library Covers API
