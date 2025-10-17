const Type = require("../models/type.model");

// @desc    Get all Type
// @route   Get /api/types/
// @access  Public
const getTypes = async (req, res) => {
  try {
    const types = await Type.findAll();
    res.json({ success: true, types });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get type by ID
// @route   Get /api/types/:id
// @access  Public
const getTypeById = async (req, res) => {
  try {
    const type = await Type.findByPk(req.params.id);
    if (!type) return res.status(404).json({ message: "Type not found" });
    res.json(type);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Create type
// @route   POST /api/types/
// @access  Private
const createType = async (req, res) => {
  try {
    const { name, price, description, image_url } = req.body;
    const type = await Type.create({ name, price, description, image_url });
    res.status(201).json({ message: "Type created successfully!", type });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Update type by ID
// @route   PUT /api/types/:id
// @access  Private
const updateType = async (req, res) => {
  try {
    const type = await Type.findByPk(req.params.id);
    if (!type) return res.status(404).json({ message: "Type not found" });
    type.name = req.body.name || type.name;
    type.price = req.body.price || type.price;
    type.description = req.body.description || type.description;
    type.image_url = req.body.image_url || type.image_url;
    const updatedType = await type.save();
    res.json({ message: "Type updated successfully!", updatedType });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Delete type by ID
// @route   DELETE /api/types/:id
// @access  Private
const deleteType = async (req, res) => {
  try {
    const type = await Type.findByPk(req.params.id);
    if (!type) return res.status(404).json({ message: "Type not found" });
    await type.destroy();
    res.json({ message: "Type deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getTypes,
  getTypeById,
  updateType,
  createType,
  deleteType,
};
