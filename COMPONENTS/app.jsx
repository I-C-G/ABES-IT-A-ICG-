// src/App.jsx
import React from 'react';
import Book from './Book';
import './book.css';

function App() {
  return (
    <div id="books-container">
      <Book />
      <Book />
      <Book />
    </div>
  );
}

export default App;