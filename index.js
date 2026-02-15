const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');

const public_users = require('./router/general.js');
const regd_users = require('./router/auth_users.js');
const books = require('./router/booksdb.js');   // ✅ make sure this exists

const PORT = 5000;
const app = express();

/* ================= MIDDLEWARE ================= */

app.use(express.json());
app.use(bodyParser.json());

app.use(session({
  secret: "fingerprint_customer",
  resave: true,
  saveUninitialized: true
}));

/* ================= ROUTES ================= */

app.use("/", public_users);
app.use("/customer", regd_users);

/*
  GET /
  Retrieve all books
*/
app.get('/', (req, res) => {
    return res.status(200).json(books);
});

/*
  GET /isbn/:isbn
*/
app.get('/isbn/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (book) {
        return res.status(200).json(book);
    } else {
        return res.status(404).json({ message: "Book not found" });
    }
});

/*
  GET /author/:author
*/
app.get('/author/:author', (req, res) => {
    const author = req.params.author.toLowerCase();

    const filteredBooks = Object.values(books).filter(book =>
        book.author.toLowerCase() === author
    );

    return res.status(200).json(filteredBooks);
});

/*
  GET /title/:title
*/
app.get('/title/:title', (req, res) => {
    const title = req.params.title.toLowerCase();

    const filteredBooks = Object.values(books).filter(book =>
        book.title.toLowerCase() === title
    );

    return res.status(200).json(filteredBooks);
});

/*
  GET /review/:isbn
*/
app.get('/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (book) {
        return res.status(200).json(book.reviews);
    } else {
        return res.status(404).json({ message: "Book not found" });
    }
});

/* ================= SERVER ================= */

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
