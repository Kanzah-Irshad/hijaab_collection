// const express = require('express');
// const router = express.Router();
// const auth = require('../middleware/authMiddleware');
// const reviewController = require('../controllers/reviewController');

// router.post('/', auth, reviewController.createReview);
// router.get('/hijab/:hijabId', reviewController.getByHijab);
// router.put('/:id', auth, reviewController.updateReview);
// router.delete('/:id', auth, reviewController.deleteReview);

// module.exports = router;const express = require('express');

const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const reviewController = require('../controllers/reviewController');

// your routes here
router.post('/', auth, reviewController.createReview);
router.get('/hijab/:hijabId', reviewController.getByHijab);
router.put('/:id', auth, reviewController.updateReview);
router.delete('/:id', auth, reviewController.deleteReview);

module.exports = router;
