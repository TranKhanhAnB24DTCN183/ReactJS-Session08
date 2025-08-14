class Book {
  id: number;
  title: string;
  author: string;
  year: number;
  constructor(id: number, title: string, author: string, year: number) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.year = year;
  }
}

class Library<T extends { id: number; title: string; author: string; year: number }> {
  books: T[] = [];
  addBook(book: T): void {
    this.books.push(book);
  }
  getBookById(id: number): T | undefined {
    return this.books.find(book => book.id === id);
  }

  removeBook(id: number): void {
    const index = this.books.findIndex(book => book.id === id);
    if (index !== -1) {
      this.books.splice(index, 1);
    }
  }

  updateBook(id: number, updatedBook: T): void {
    const index = this.books.findIndex(book => book.id === id);
    if (index !== -1) {
      this.books[index] = updatedBook;
    }
  }

  listBooks(): T[] {
    return this.books;
  }

  findBooksByTitleOrAuthor(searchTerm: string): T[] {
    return this.books.filter(book => book.title.includes(searchTerm) || book.author.includes(searchTerm));
  }

  getTotalBooks(): number {
    return this.books.length;
  }

  findBooksByYear(year: number): T[] {
    return this.books.filter(book => book.year === year);
  }
}

// bai nay la bai tap tong hop luc sang nhe chu khong co lam bai 10

