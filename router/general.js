const express = require('express');
const axios = require('axios');
const public_users = express.Router();
const books = require('./booksdb.js');


// ---------------------------------
// Task 11 – Get all books (async/await)
// ---------------------------------
public_users.get('/async/books', async (req, res) => {
    try {
        return res.status(200).json(books);
    } catch (error) {
        return res.status(500).json({ message: "Error retrieving books" });
    }
});


// ---------------------------------
// Get book by ISBN (Promise)
// ---------------------------------
public_users.get('/async/books/isbn/:isbn', (req, res) => {
    const isbn = req.params.isbn;

    return new Promise((resolve, reject) => {
        const book = books[isbn];

        if (book) {
            resolve(book);
        } else {
            reject("Book not found");
        }
    })
    .then(book => res.status(200).json(book))
    .catch(err => res.status(404).json({ message: err }));
});


// ---------------------------------
// Get books by Author (async/await)
// ---------------------------------
public_users.get('/async/books/author/:author', async (req, res) => {
    const author = req.params.author;

    try {
        const filteredBooks = Object.values(books).filter(
            book => book.author.toLowerCase() === author.toLowerCase()
        );

        return res.status(200).json(filteredBooks);
    } catch (error) {
        return res.status(500).json({ message: "Error retrieving books by author" });
    }
});


// ---------------------------------
// Get books by Title (async/await)
// ---------------------------------
public_users.get('/async/books/title/:title', async (req, res) => {
    const title = req.params.title;

    try {
        const filteredBooks = Object.values(books).filter(
            book => book.title.toLowerCase() === title.toLowerCase()
        );

        return res.status(200).json(filteredBooks);
    } catch (error) {
        return res.status(500).json({ message: "Error retrieving books by title" });
    }
});

module.exports = public_users;
