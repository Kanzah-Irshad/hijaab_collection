const Review = require('../models/Review');

exports.createReview = async (req, res) => {
  try {
    const { hijab, rating, text } = req.body;

    if (!hijab || !rating) {
      return res.status(400).json({ message: 'Hijab and rating required' });
    }

    // Check if user already reviewed this hijab
    const existingReview = await Review.findOne({ hijab, user: req.user.id });
    if (existingReview) {
      return res.status(400).json({ message: 'You already reviewed this hijab' });
    }

    const review = new Review({
      user: req.user.id,
      hijab,
      rating,
      text,
    });

    await review.save();
    res.status(201).json(review);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// exports.getByHijab = async (req, res) => {
//   try {
//     const reviews = await Review.find({ hijab: req.params.hijabId }).populate('user', 'name').sort({ createdAt: -1 });
//     res.json(reviews);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// };
exports.getByHijab = async (req, res) => {
  try {
    const reviews = await Review.find({ hijab: req.params.hijabId })
      .populate('user', 'name email')  // populate user details
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while fetching reviews' });
  }
};


exports.updateReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const { rating, text } = req.body;
    if (rating) review.rating = rating;
    if (text) review.text = text;

    await review.save();
    res.json(review);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};


exports.deleteReview = async (req, res) => {
  try {
    const reviewId = req.params.id;

    // Optional: verify that the review belongs to the user making the request
    const review = await Review.findById(reviewId);
    if (!review) return res.status(404).json({ message: 'Review not found' });

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this review' });
    }

    await Review.findByIdAndDelete(reviewId);

    res.status(200).json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ message: 'Server error deleting review' });
  }
};