const Province = require("../models/province.model");

// @desc    Get all Province
// @route   Get /api/provinces/
// @access  Public
const getProvinces = async (req, res) => {
  try {
    const provinces = await Province.findAll();
    res.json({ success: true, provinces });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get province by ID
// @route   Get /api/provinces/:id
// @access  Public
const getProvinceById = async (req, res) => {
  try {
    const province = await Province.findByPk(req.params.id);
    if (!province)
      return res.status(404).json({ message: "Province not found" });
    res.json({ success: true, province });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Create province
// @route   POST /api/provinces/
// @access  Private
const createProvince = async (req, res) => {
  try {
    const { name, price, description, image_url } = req.body;
    const province = await Province.create({
      name,
      price,
      description,
      image_url,
    });
    res
      .status(201)
      .json({ message: "Province created successfully!", province });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Update province by ID
// @route   PUT /api/provinces/:id
// @access  Private
const updateProvince = async (req, res) => {
  try {
    const province = await Province.findByPk(req.params.id);
    if (!province)
      return res.status(404).json({ message: "Province not found" });
    province.name = req.body.name || province.name;
    province.price = req.body.price || province.price;
    province.description = req.body.description || province.description;
    province.image_url = req.body.image_url || province.image_url;
    const updatedProvince = await province.save();
    res.json({ message: "Province updated successfully!", updatedProvince });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Delete province by ID
// @route   DELETE /api/provinces/:id
// @access  Private
const deleteProvince = async (req, res) => {
  try {
    const province = await Province.findByPk(req.params.id);
    if (!province)
      return res.status(404).json({ message: "Province not found" });
    await province.destroy();
    res.json({ message: "Province deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getProvinces,
  getProvinceById,
  updateProvince,
  createProvince,
  deleteProvince,
};
