import { initialBooks, initialReaders, initialBorrows } from './mockData';

class ApiService {
  constructor() {
    // Загружаем данные из localStorage или используем mock данные
    this.books = this.loadFromStorage('library-books') || [...initialBooks];
    this.readers = this.loadFromStorage('library-readers') || [...initialReaders];
    this.borrows = this.loadFromStorage('library-borrows') || [...initialBorrows];
    this.nextBookId = this.getNextId(this.books);
    this.nextReaderId = this.getNextId(this.readers);
    this.nextBorrowId = this.getNextId(this.borrows);
  }

  // Метод для загрузки из localStorage
  loadFromStorage(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return null;
    }
  }

  // Метод для сохранения в localStorage
  saveToStorage(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  // Метод для вычисления следующего ID
  getNextId(array) {
    return array.length > 0 ? Math.max(...array.map(item => item.id)) + 1 : 1;
  }

  // Books CRUD
  async getBooks() {
    return this.books;
  }

  async getBookById(id) {
    return this.books.find(book => book.id === id);
  }

  async createBook(bookData) {
    const newBook = {
      id: this.nextBookId++,
      ...bookData,
      createdAt: new Date().toISOString().split('T')[0],
      status: bookData.status || 'available'
    };
    this.books.push(newBook);
    this.saveToStorage('library-books', this.books);
    return newBook;
  }

  async updateBook(id, bookData) {
    const index = this.books.findIndex(book => book.id === id);
    if (index !== -1) {
      this.books[index] = { ...this.books[index], ...bookData };
      this.saveToStorage('library-books', this.books);
      return this.books[index];
    }
    return null;
  }

  async deleteBook(id) {
    const index = this.books.findIndex(book => book.id === id);
    if (index !== -1) {
      this.books.splice(index, 1);
      this.saveToStorage('library-books', this.books);
      return true;
    }
    return false;
  }

  // Readers CRUD
  async getReaders() {
    return this.readers;
  }

  async createReader(readerData) {
    const newReader = {
      id: this.nextReaderId++,
      ...readerData
    };
    this.readers.push(newReader);
    this.saveToStorage('library-readers', this.readers);
    return newReader;
  }

  async updateReader(id, readerData) {
    const index = this.readers.findIndex(reader => reader.id === id);
    if (index !== -1) {
      this.readers[index] = { ...this.readers[index], ...readerData };
      this.saveToStorage('library-readers', this.readers);
      return this.readers[index];
    }
    return null;
  }

  async deleteReader(id) {
    const index = this.readers.findIndex(reader => reader.id === id);
    if (index !== -1) {
      this.readers.splice(index, 1);
      this.saveToStorage('library-readers', this.readers);
      return true;
    }
    return false;
  }

  // Borrows management
  async getBorrows() {
    return this.borrows.map(borrow => ({
      ...borrow,
      book: this.books.find(b => b.id === borrow.bookId),
      reader: this.readers.find(r => r.id === borrow.readerId)
    }));
  }

  async borrowBook(borrowData) {
    const newBorrow = {
      id: this.nextBorrowId++,
      ...borrowData,
      borrowDate: new Date().toISOString().split('T')[0],
      status: 'active'
    };
    this.borrows.push(newBorrow);
    this.saveToStorage('library-borrows', this.borrows);
    
    // Update book status
    const bookIndex = this.books.findIndex(b => b.id === borrowData.bookId);
    if (bookIndex !== -1) {
      this.books[bookIndex].status = 'borrowed';
      this.saveToStorage('library-books', this.books);
    }
    
    return newBorrow;
  }

  async returnBook(borrowId) {
    const borrow = this.borrows.find(b => b.id === borrowId);
    if (borrow) {
      borrow.returnDate = new Date().toISOString().split('T')[0];
      borrow.status = 'returned';
      this.saveToStorage('library-borrows', this.borrows);
      
      // Update book status
      const bookIndex = this.books.findIndex(b => b.id === borrow.bookId);
      if (bookIndex !== -1) {
        this.books[bookIndex].status = 'available';
        this.saveToStorage('library-books', this.books);
      }
      
      return borrow;
    }
    return null;
  }

  // Reports
  async generateReport() {
    const report = {
      totalBooks: this.books.length,
      availableBooks: this.books.filter(b => b.status === 'available').length,
      borrowedBooks: this.books.filter(b => b.status === 'borrowed').length,
      totalReaders: this.readers.length,
      activeBorrows: this.borrows.filter(b => b.status === 'active').length,
      popularGenre: this.getMostPopularGenre(),
      recentBorrows: this.borrows.slice(-5)
    };
    return report;
  }

  getMostPopularGenre() {
    const genreCount = {};
    this.borrows.forEach(borrow => {
      const book = this.books.find(b => b.id === borrow.bookId);
      if (book) {
        genreCount[book.genre] = (genreCount[book.genre] || 0) + 1;
      }
    });
    
    return Object.keys(genreCount).reduce((a, b) => 
      genreCount[a] > genreCount[b] ? a : b, '');
  }

  // Метод для сброса к исходным данным
  async resetToMockData() {
    this.books = [...initialBooks];
    this.readers = [...initialReaders];
    this.borrows = [...initialBorrows];
    this.nextBookId = this.getNextId(this.books);
    this.nextReaderId = this.getNextId(this.readers);
    this.nextBorrowId = this.getNextId(this.borrows);
    
    this.saveToStorage('library-books', this.books);
    this.saveToStorage('library-readers', this.readers);
    this.saveToStorage('library-borrows', this.borrows);
    
    return true;
  }
}

export default new ApiService();