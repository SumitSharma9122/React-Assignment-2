/**
 * booksSlice.js
 * Redux Toolkit slice for managing the books state.
 * Contains the initial dummy book data and reducers for adding new books.
 * Uses createSlice for simplified Redux logic with Immer-powered immutable updates.
 */
import { createSlice } from '@reduxjs/toolkit';

// Dummy book data for the library system
const initialBooks = [
  {
    id: 1,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Fiction',
    rating: 4.5,
    description:
      'Set in the Jazz Age on Long Island, the novel depicts narrator Nick Carraway\'s interactions with mysterious millionaire Jay Gatsby and Gatsby\'s obsession to reunite with his former lover, Daisy Buchanan. A masterpiece exploring themes of decadence, idealism, social upheaval, and excess.',
    cover: 'https://covers.openlibrary.org/b/id/7222246-L.jpg',
    popular: true,
  },
  {
    id: 2,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    category: 'Fiction',
    rating: 4.8,
    description:
      'A gripping, heart-wrenching tale of racial injustice in the Deep South. Through the eyes of young Scout Finch, readers witness her father, Atticus, a moral hero, as he defends a Black man falsely accused of a crime in 1930s Alabama.',
    cover: 'https://covers.openlibrary.org/b/id/8228691-L.jpg',
    popular: true,
  },
  {
    id: 3,
    title: '1984',
    author: 'George Orwell',
    category: 'Sci-Fi',
    rating: 4.7,
    description:
      'A dystopian novel set in a totalitarian society ruled by Big Brother. Winston Smith struggles against the oppressive regime that controls every aspect of life — even thought. A prophetic and haunting exploration of power, surveillance, and individual freedom.',
    cover: 'https://covers.openlibrary.org/b/id/7222246-L.jpg',
    popular: true,
  },
  {
    id: 4,
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    category: 'Non-Fiction',
    rating: 4.6,
    description:
      'An epic narrative spanning the entire history of humankind. From the Stone Age to the Silicon Age, Harari explores how Homo sapiens came to dominate the world through cognitive, agricultural, and scientific revolutions.',
    cover: 'https://covers.openlibrary.org/b/id/8409502-L.jpg',
    popular: true,
  },
  {
    id: 5,
    title: 'Dune',
    author: 'Frank Herbert',
    category: 'Sci-Fi',
    rating: 4.6,
    description:
      'Set in the distant future amidst a sprawling feudal interstellar society, Dune tells the story of young Paul Atreides as his family takes control of the desert planet Arrakis, the only source of the most valuable substance in the universe — the spice melange.',
    cover: 'https://covers.openlibrary.org/b/id/7327624-L.jpg',
    popular: true,
  },
  {
    id: 6,
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Fiction',
    rating: 4.4,
    description:
      'A romantic novel following the turbulent relationship between Elizabeth Bennet and the proud Mr. Darcy. Set in rural England in the early 19th century, it is a witty exploration of manners, morality, and marriage.',
    cover: 'https://covers.openlibrary.org/b/id/12645114-L.jpg',
    popular: false,
  },
  {
    id: 7,
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    category: 'Fantasy',
    rating: 4.7,
    description:
      'Bilbo Baggins, a comfortable hobbit, is whisked away on an unexpected journey by the wizard Gandalf and a company of dwarves. They seek to reclaim the Lonely Mountain and its vast treasure from the dragon Smaug.',
    cover: 'https://covers.openlibrary.org/b/id/6979861-L.jpg',
    popular: true,
  },
  {
    id: 8,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Non-Fiction',
    rating: 4.8,
    description:
      'A revolutionary guide to building good habits and breaking bad ones. James Clear reveals practical strategies based on the science of tiny changes that deliver remarkable results over time.',
    cover: 'https://covers.openlibrary.org/b/id/10958382-L.jpg',
    popular: false,
  },
  {
    id: 9,
    title: 'The Hitchhiker\'s Guide to the Galaxy',
    author: 'Douglas Adams',
    category: 'Sci-Fi',
    rating: 4.5,
    description:
      'Seconds before Earth is demolished to make way for a galactic freeway, Arthur Dent is plucked off the planet by his friend Ford Prefect. Together they begin a wild journey through space guided by the electronic book, The Hitchhiker\'s Guide to the Galaxy.',
    cover: 'https://covers.openlibrary.org/b/id/8775079-L.jpg',
    popular: false,
  },
  {
    id: 10,
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    category: 'Fantasy',
    rating: 4.9,
    description:
      'Harry Potter discovers on his eleventh birthday that he is a wizard. He enters the Hogwarts School of Witchcraft and Wizardry and begins an extraordinary adventure filled with friendship, courage, and the discovery of his own incredible destiny.',
    cover: 'https://covers.openlibrary.org/b/id/10110415-L.jpg',
    popular: true,
  },
  {
    id: 11,
    title: 'Educated',
    author: 'Tara Westover',
    category: 'Non-Fiction',
    rating: 4.7,
    description:
      'A memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge University. A powerful testament to the transformative power of education.',
    cover: 'https://covers.openlibrary.org/b/id/8225261-L.jpg',
    popular: false,
  },
  {
    id: 12,
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    category: 'Fiction',
    rating: 4.0,
    description:
      'Holden Caulfield narrates his story of alienation and disillusionment in post-war New York City. A classic coming-of-age story that captures the teenage angst and rebellion of its unforgettable protagonist.',
    cover: 'https://covers.openlibrary.org/b/id/8231856-L.jpg',
    popular: false,
  },
];

// Create the books slice with Redux Toolkit
const booksSlice = createSlice({
  name: 'books',
  initialState: {
    booksList: initialBooks, // Array of all books in the library
  },
  reducers: {
    /**
     * addBook - Adds a new book to the beginning of the books list.
     * The book is prepended so it appears first when browsing.
     * A unique ID is generated based on the current timestamp.
     * @param {Object} state - Current state (handled by Immer)
     * @param {Object} action - Contains the new book data in action.payload
     */
    addBook: (state, action) => {
      const newBook = {
        ...action.payload,
        id: Date.now(), // Generate unique ID using timestamp
        popular: false, // New books are not popular by default
      };
      state.booksList.unshift(newBook); // Prepend to show at the beginning
    },
  },
});

// Export the addBook action creator
export const { addBook } = booksSlice.actions;

// Export the reducer as default for store configuration
export default booksSlice.reducer;
