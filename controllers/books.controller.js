const bookService = require("../services/books.service");

function getAllBooks(req, res) {
  res.json(bookService.getAllBooks());
}

function getBookById(req, res) {
  const book = bookService.getBookById(req.params.id);
  res.json(book);
}

module.exports = { getAllBooks, getBookById };
