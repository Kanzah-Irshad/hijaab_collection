// ///backend models/ Reviews/js
// const mongoose = require('mongoose');

// const reviewSchema = new mongoose.Schema({
//   user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   hijab: { type: mongoose.Schema.Types.ObjectId, ref: 'Hijab', required: true },
//   rating: { type: Number, required: true, min: 1, max: 5 },
//   text: { type: String },
// }, { timestamps: true });

// module.exports = mongoose.model('Review', reviewSchema);




// const mongoose = require('mongoose');

// const reviewSchema = new mongoose.Schema({
//   user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   hijab: { type: String, required: true }, // String type to match frontend static hijab IDs
//   rating: { type: Number, required: true, min: 1, max: 5 },
//   text: { type: String },
// }, { timestamps: true });

// module.exports = mongoose.model('Review', reviewSchema);

const mongoose = require('mongoose');  // <-- add this line at the top

// const reviewSchema = new mongoose.Schema({
//   user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   hijab: { type: mongoose.Schema.Types.ObjectId, ref: 'Hijab', required: true },
//   rating: { type: Number, required: true, min: 1, max: 5 },
//   text: { type: String },
// }, { timestamps: true });


const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  hijab: { type: String, required: true },  // <-- changed from ObjectId to String
  rating: { type: Number, required: true, min: 1, max: 5 },
  text: { type: String },
}, { timestamps: true });


module.exports = mongoose.model('Review', reviewSchema);
