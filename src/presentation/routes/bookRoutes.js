const express = require('express');
const router = express.Router();
const controller = require('../controllers/bookController');

router.get('/', controller.getAllBooks);
router.get('/:id', controller.getBookById);
router.post('/', controller.createBook);
router.put('/:id', controller.updateBook);
router.patch('/:id/borrow', controller.borrowBook);
router.patch('/:id/return', controller.returnBook);
router.delete('/:id', controller.deleteBook);

module.exports = router;
