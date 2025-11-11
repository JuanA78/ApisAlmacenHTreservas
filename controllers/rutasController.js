const Ruta = require('../models/Ruta');

// Crear ruta
exports.crearRuta = async (req, res) => {
  try {
    const ruta = new Ruta(req.body);
    await ruta.save();
    res.status(201).json(ruta);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la ruta', error });
  }
};

// Obtener todas las rutas
exports.obtenerRutas = async (req, res) => {
  try {
    const rutas = await Ruta.find();
    res.json(rutas);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener rutas', error });
  }
};

// Obtener ruta por ID
exports.obtenerRutaPorId = async (req, res) => {
  try {
    const ruta = await Ruta.findById(req.params.id);
    if (!ruta) return res.status(404).json({ message: 'Ruta no encontrada' });
    res.json(ruta);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener la ruta', error });
  }
};

// Actualizar ruta
exports.actualizarRuta = async (req, res) => {
  try {
    const ruta = await Ruta.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(ruta);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la ruta', error });
  }
};

// Eliminar ruta
exports.eliminarRuta = async (req, res) => {
  try {
    await Ruta.findByIdAndDelete(req.params.id);
    res.json({ message: 'Ruta eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la ruta', error });
  }
};
