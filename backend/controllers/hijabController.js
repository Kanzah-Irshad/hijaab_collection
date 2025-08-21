const Hijab = require('../models/Hijab');

exports.getAll = async (req, res) => {
  const items = await Hijab.find({}).sort({ createdAt: -1 });
  res.json(items);
};

exports.create = async (req, res) => {
  // protected route (admin in future) — for now allow logged-in users
  const { title, description, image } = req.body;
  const item = new Hijab({ title, description, image });
  await item.save();
  res.status(201).json(item);
};