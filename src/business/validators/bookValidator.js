// src/business/validators/bookValidator.js
class BookValidator {
    validateBookData(data) {
        const { title, author, isbn } = data;
        
        if (!title || !author || !isbn) {
            throw new Error('Title, author, and ISBN are required');
        }
        
        return true;
    }
    
    validateISBN(isbn) {
    if (!isbn) {
        throw new Error('ISBN is required');
    }

    const cleanISBN = isbn.replace(/-/g, '');
    const pattern = /^(97[89])?\d{9}[\dXx]$/;

    if (!pattern.test(cleanISBN)) {
        throw new Error('Invalid ISBN format');
    }
}

    
    validateId(id) {
        const numId = parseInt(id);
        if (isNaN(numId) || numId <= 0) {
            throw new Error('Invalid book ID');
        }
        return numId;
    }
}

module.exports = new BookValidator();