// const mongoose = require('mongoose');

// const hijabSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   description: { type: String },
//   image: { type: String }, // URL or path
// }, { timestamps: true });

// module.exports = mongoose.model('Hijab', hijabSchema);const mongoose = require('mongoose');



const mongoose = require('mongoose');

const hijabSchema = new mongoose.Schema({
  name: String,
  image: String,
});

module.exports = mongoose.model('Hijab', hijabSchema);
