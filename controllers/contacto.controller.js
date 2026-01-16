const Contacto = require('../models/Contacto');

exports.createContacto = async (req, res) => {
  try {
    const contacto = new Contacto(req.body);
    await contacto.save();
    res.status(201).json(contacto);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getContactos = async (req, res) => {
  try {
    const contactos = await Contacto.find();
    res.json(contactos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getContactoById = async (req, res) => {
  try {
    const contacto = await Contacto.findById(req.params.id);
    if (!contacto) {
      return res.status(404).json({ message: 'Contacto no encontrado' });
    }
    res.json(contacto);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateContacto = async (req, res) => {
  try {
    const contacto = await Contacto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!contacto) {
      return res.status(404).json({ message: 'Contacto no encontrado' });
    }
    res.json(contacto);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteContacto = async (req, res) => {
  try {
    const contacto = await Contacto.findByIdAndDelete(req.params.id);
    if (!contacto) {
      return res.status(404).json({ message: 'Contacto no encontrado' });
    }
    res.json({ message: 'Contacto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
