const bookRepository = require('../../data/repositories/bookRepository');
const bookValidator = require('../validators/bookValidator');

class BookService {

    async getAllBooks(status = null) {
        // (optional) validate status ถ้าส่งมา
        if (status && !['available', 'borrowed'].includes(status)) {
            throw new Error('Invalid book status');
        }

        const books = await bookRepository.findAll(status);

        const available = books.filter(b => b.status === 'available').length;
        const borrowed = books.filter(b => b.status === 'borrowed').length;

        return {
            books,
            statistics: {
                available,
                borrowed,
                total: books.length
            }
        };
    }

    async getBookById(id) {
        const bookId = bookValidator.validateId(id);

        const book = await bookRepository.findById(bookId);
        if (!book) {
            throw new Error('Book not found');
        }

        return book;
    }

    async createBook(bookData) {
        bookValidator.validateBookData(bookData);
        bookValidator.validateISBN(bookData.isbn);

        return await bookRepository.create(bookData);
    }

    async updateBook(id, bookData) {
        const bookId = bookValidator.validateId(id);
        bookValidator.validateBookData(bookData);
        bookValidator.validateISBN(bookData.isbn);

        const existingBook = await bookRepository.findById(bookId);
        if (!existingBook) {
            throw new Error('Book not found');
        }

        return await bookRepository.update(bookId, bookData);
    }

    async borrowBook(id) {
        const bookId = bookValidator.validateId(id);

        const book = await bookRepository.findById(bookId);
        if (!book) {
            throw new Error('Book not found');
        }

        if (book.status === 'borrowed') {
            throw new Error('Book is already borrowed');
        }

        return await bookRepository.updateStatus(bookId, 'borrowed');
    }

    async returnBook(id) {
        const bookId = bookValidator.validateId(id);

        const book = await bookRepository.findById(bookId);
        if (!book) {
            throw new Error('Book not found');
        }

        if (book.status !== 'borrowed') {
            throw new Error('Book is not borrowed');
        }

        return await bookRepository.updateStatus(bookId, 'available');
    }

    async deleteBook(id) {
        const bookId = bookValidator.validateId(id);

        const book = await bookRepository.findById(bookId);
        if (!book) {
            throw new Error('Book not found');
        }

        if (book.status === 'borrowed') {
            throw new Error('Cannot delete borrowed book');
        }

        return await bookRepository.delete(bookId);
    }
}

module.exports = new BookService();
