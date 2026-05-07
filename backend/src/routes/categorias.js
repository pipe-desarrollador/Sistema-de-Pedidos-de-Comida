const express = require('express');
const asyncHandler = require('../asyncHandler');
const categoriasController = require('../controllers/categoriasController');

const router = express.Router();

router.get('/', asyncHandler(categoriasController.list));

module.exports = router;
