const express = require('express');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const regd_users = express.Router();

regd_users.use(bodyParser.json());

// Temporary in-memory users array
let users = [];

// -----------------------------
// Helper function
// -----------------------------
const isValid = (username) => {
    return typeof username === "string" && username.trim() !== "";
};

const authenticatedUser = (username, password) => {
    return users.find(user => 
        user.username === username && user.password === password
    );
};

// -----------------------------
// REGISTER NEW USER
// -----------------------------
regd_users.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Username and password required" });
    }

    if (!isValid(username)) {
        return res.status(400).json({ message: "Invalid username" });
    }

    const userExists = users.find(user => user.username === username);

    if (userExists) {
        return res.status(409).json({ message: "User already exists!" });
    }

    users.push({ username, password });

    return res.status(200).json({
        message: "User successfully registered. Now you can login"
    });
});

// -----------------------------
// LOGIN USER
// -----------------------------
regd_users.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Username and password required" });
    }

    const user = authenticatedUser(username, password);

    if (!user) {
        return res.status(403).json({ message: "Invalid login. Check username and password" });
    }

    // Create JWT Token
    const accessToken = jwt.sign(
        { username: username },
        "access",
        { expiresIn: "1h" }
    );

    req.session = {};
    req.session.authorization = {
        accessToken,
        username
    };

    return res.status(200).json({
        message: "User successfully logged in",
        token: accessToken
    });
});

// -----------------------------
// ADD OR MODIFY BOOK REVIEW
// -----------------------------
regd_users.put("/auth/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const review = req.body.review;
  const username = req.body.username || "anonymous";

  const books = require("./booksdb.js");

  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }

  books[isbn].reviews[username] = review;

  return res.status(200).json({
    message: "Review added/updated successfully",
    reviews: books[isbn].reviews
  });
});

// -----------------------------
// DELETE BOOK REVIEW
// -----------------------------
regd_users.delete("/auth/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const books = require("./booksdb.js");

  const username = Object.keys(books[isbn].reviews)[0];

  if (!books[isbn] || !username) {
    return res.status(404).json({ message: "Review not found" });
  }

  delete books[isbn].reviews[username];

  return res.status(200).json({
    message: "Review deleted successfully"
  });
});

module.exports = regd_users;
