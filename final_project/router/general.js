const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
const axios = require('axios');

// Task 1: Get the list of all books
public_users.get('/', function (req, res) {
  res.send(JSON.stringify(books, null, 2));
});

// Task 2: Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.send(JSON.stringify(books[isbn], null, 2));
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Task 3: Get book details based on author
public_users.get('/author/:author', function (req, res) {
  const author = req.params.author;
  let filtered = {};
  for (let isbn in books) {
    if (books[isbn].author === author) {
      filtered[isbn] = books[isbn];
    }
  }
  if (Object.keys(filtered).length > 0) {
    res.send(JSON.stringify(filtered, null, 2));
  } else {
    res.status(404).json({ message: "No books found for this author" });
  }
});

// Task 4: Get book details based on title
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title;
  let filtered = {};
  for (let isbn in books) {
    if (books[isbn].title === title) {
      filtered[isbn] = books[isbn];
    }
  }
  if (Object.keys(filtered).length > 0) {
    res.send(JSON.stringify(filtered, null, 2));
  } else {
    res.status(404).json({ message: "No books found for this title" });
  }
});

// Task 5: Get book reviews based on ISBN
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    if (Object.keys(books[isbn].reviews).length > 0) {
      res.send(JSON.stringify(books[isbn].reviews, null, 2));
    } else {
      res.send(JSON.stringify({ message: "No reviews found for this book." }));
    }
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Task 6: Register a new user
public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  if (username && password) {
    if (!isValid(username)) {
      users.push({ "username": username, "password": password });
      return res.status(200).json({ message: "User successfully registered. Now you can login" });
    } else {
      return res.status(404).json({ message: "User already exists!" });
    }
  }
  return res.status(404).json({ message: "Unable to register user." });
});

// ===== Tasks 10-13: Same functionality using Promise callbacks / Async-Await with Axios =====

// Task 10: Get all books using Async-Await with Axios
async function getAllBooks() {
  try {
    const response = await axios.get('http://localhost:5000/');
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

// Task 10 (Promise version): Get all books using Promise callbacks with Axios
function getAllBooksWithPromise() {
  return axios.get('http://localhost:5000/')
    .then((response) => {
      console.log(response.data);
      return response.data;
    })
    .catch((error) => {
      console.log(error);
    });
}

// Task 11: Get book details based on ISBN using Async-Await with Axios
async function getBookByISBN(isbn) {
  try {
    const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

// Task 11 (Promise version)
function getBookByISBNWithPromise(isbn) {
  return axios.get(`http://localhost:5000/isbn/${isbn}`)
    .then((response) => {
      console.log(response.data);
      return response.data;
    })
    .catch((error) => {
      console.log(error);
    });
}

// Task 12: Get book details based on Author using Async-Await with Axios
async function getBookByAuthor(author) {
  try {
    const response = await axios.get(`http://localhost:5000/author/${encodeURIComponent(author)}`);
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

// Task 12 (Promise version)
function getBookByAuthorWithPromise(author) {
  return axios.get(`http://localhost:5000/author/${encodeURIComponent(author)}`)
    .then((response) => {
      console.log(response.data);
      return response.data;
    })
    .catch((error) => {
      console.log(error);
    });
}

// Task 13: Get book details based on Title using Async-Await with Axios
async function getBookByTitle(title) {
  try {
    const response = await axios.get(`http://localhost:5000/title/${encodeURIComponent(title)}`);
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

// Task 13 (Promise version)
function getBookByTitleWithPromise(title) {
  return axios.get(`http://localhost:5000/title/${encodeURIComponent(title)}`)
    .then((response) => {
      console.log(response.data);
      return response.data;
    })
    .catch((error) => {
      console.log(error);
    });
}

// Optional: expose the async versions as routes for testing
public_users.get('/async', async function (req, res) {
  const data = await getAllBooks();
  res.send(JSON.stringify(data, null, 2));
});

public_users.get('/async/isbn/:isbn', async function (req, res) {
  const data = await getBookByISBN(req.params.isbn);
  res.send(JSON.stringify(data, null, 2));
});

public_users.get('/async/author/:author', async function (req, res) {
  const data = await getBookByAuthor(req.params.author);
  res.send(JSON.stringify(data, null, 2));
});

public_users.get('/async/title/:title', async function (req, res) {
  const data = await getBookByTitle(req.params.title);
  res.send(JSON.stringify(data, null, 2));
});

module.exports.general = public_users;
module.exports.getAllBooks = getAllBooks;
module.exports.getBookByISBN = getBookByISBN;
module.exports.getBookByAuthor = getBookByAuthor;
module.exports.getBookByTitle = getBookByTitle;
