function Book(title, author, year) {
  this.title = title;
  this.author = author;
  this.year = year;
}
const library = [];
function addBook(title, author, year) {
  const newBook = new Book(title, author, year);
  library.push(newBook);
  displayBooks(library);
}
function searchBooks(query) {
  const filtered = library.filter(book =>
    book.title.toLowerCase().includes(query.toLowerCase())
  );
  displayBooks(filtered);
}
