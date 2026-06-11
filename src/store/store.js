/**
 * store.js
 * Redux store configuration using Redux Toolkit's configureStore.
 * Combines all reducers (currently just books) into a single store.
 */
import { configureStore } from '@reduxjs/toolkit';
import booksReducer from './booksSlice';

// Configure and export the Redux store
const store = configureStore({
  reducer: {
    books: booksReducer, // Books reducer manages the library state
  },
});

export default store;
