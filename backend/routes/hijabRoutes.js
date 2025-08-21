const express = require('express');
const router = express.Router();
const { getAll, create } = require('../controllers/hijabController');
const auth = require('../middleware/authMiddleware');

router.get('/', getAll);
router.post('/', auth, create); // protected, logged-in users can add

module.exports = router;