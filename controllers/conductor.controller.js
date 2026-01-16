const Conductor = require('../models/Conductor');

exports.createConductor = async (req, res) => {
  try {
    const conductor = new Conductor(req.body);
    await conductor.save();
    res.status(201).json(conductor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getConductores = async (req, res) => {
  try {
    const conductores = await Conductor.find();
    res.json(conductores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getConductorById = async (req, res) => {
  try {
    const conductor = await Conductor.findById(req.params.id);
    if (!conductor) {
      return res.status(404).json({ message: 'Conductor no encontrado' });
    }
    res.json(conductor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateConductor = async (req, res) => {
  try {
    const conductor = await Conductor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!conductor) {
      return res.status(404).json({ message: 'Conductor no encontrado' });
    }
    res.json(conductor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteConductor = async (req, res) => {
  try {
    const conductor = await Conductor.findByIdAndDelete(req.params.id);
    if (!conductor) {
      return res.status(404).json({ message: 'Conductor no encontrado' });
    }
    res.json({ message: 'Conductor eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
