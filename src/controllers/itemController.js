const Item = require('../models/Item');

// GET /api/items
const getItems = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, q } = req.query;
    const query = {};
    if (q) {
      query.$or = [{ name: new RegExp(q, 'i') }, { sku: new RegExp(q, 'i') }, { description: new RegExp(q, 'i') }];
    }

    const items = await Item.find(query)
      .populate('category')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const count = await Item.countDocuments(query);
    res.json({ items, total: count, page: Number(page), pages: Math.ceil(count / limit) });
  } catch (err) {
    next(err);
  }
};

// GET /api/items/:id
const getItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id).populate('category');
    if (!item) {
      res.status(404);
      throw new Error('Item not found');
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

// POST /api/items
const createItem = async (req, res, next) => {
  try {
    const { name, sku, description, category, quantity, price, location } = req.body;
    if (!name || !sku) {
      res.status(400);
      throw new Error('Name and SKU are required');
    }
    const exists = await Item.findOne({ sku });
    if (exists) {
      res.status(400);
      throw new Error('SKU already exists');
    }
    const item = await Item.create({ name, sku, description, category, quantity, price, location });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

// PUT /api/items/:id
const updateItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const item = await Item.findByIdAndUpdate(id, updates, { new: true }).populate('category');
    if (!item) {
      res.status(404);
      throw new Error('Item not found');
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/items/:id
const deleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await Item.findByIdAndDelete(id);
    if (!item) {
      res.status(404);
      throw new Error('Item not found');
    }
    res.json({ message: 'Item deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getItems, getItem, createItem, updateItem, deleteItem };
