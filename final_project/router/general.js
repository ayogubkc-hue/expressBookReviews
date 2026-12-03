const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

public_users.post("/register", (req, res) => {
    return res.status(300).json({ message: "Yet to be implemented" });
});

// TASK 1: Get all books
public_users.get('/', function (req, res) {
    res.send(JSON.stringify(books, null, 4));
});

// TASK 2: Get book by ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    res.send(books[isbn]);
});

// TASK 3: Get books by author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    const result = [];

    for (let isbn in books) {
        if (books[isbn].author === author) {
            result.push(books[isbn]);
        }
    }

    res.json(result);
});

// TASK 4: Get books by title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    const result = [];

    for (let isbn in books) {
        if (books[isbn].title === title) {
            result.push(books[isbn]);
        }
    }

    res.json(result);
});

// TASK 5: Get book reviews
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    res.json(books[isbn].reviews);
});

// TASK 10: Get all books using Axios and Promise
public_users.get('/async/books', (req, res) => {
    axios.get('http://localhost:5000/')
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            res.status(500).json({ message: error.message });
        });
});

// TASK 11: Get book by ISBN using Axios and async/await
public_users.get('/async/isbn/:isbn', async (req, res) => {
    try {
        const response = await axios.get(
            `http://localhost:5000/isbn/${encodeURIComponent(req.params.isbn)}`
        );
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// TASK 12: Get books by author using Axios and Promise
public_users.get('/async/author/:author', (req, res) => {
    axios.get(
        `http://localhost:5000/author/${encodeURIComponent(req.params.author)}`
    )
        .then(response => {
            res.json(response.data);
        })
        .catch(error => {
            res.status(500).json({ message: error.message });
        });
});

// TASK 13: Get books by title using Axios and async/await
public_users.get('/async/title/:title', async (req, res) => {
    try {
        const response = await axios.get(
            `http://localhost:5000/title/${encodeURIComponent(req.params.title)}`
        );
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports.general = public_users;