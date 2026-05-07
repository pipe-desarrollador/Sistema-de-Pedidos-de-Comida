const express = require('express');
const asyncHandler = require('../asyncHandler');
const productosController = require('../controllers/productosController');

const router = express.Router();

router.get('/', asyncHandler(productosController.list));
router.get('/:id', asyncHandler(productosController.getById));

module.exports = router;
