const express = require('express');
const asyncHandler = require('../asyncHandler');
const menuController = require('../controllers/menuController');

const router = express.Router();

router.get('/', asyncHandler(menuController.getMenu));

module.exports = router;
