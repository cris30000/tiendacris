const mongoose = require('mongoose');

const clienteSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    telefono: String,
    direccion: {
        calle: String,
        ciudad: String,
        codigoPostal: String,
        pais: String
    },
    fechaRegistro: { type: Date, default: Date.now },
    activo: { type: Boolean, default: true }
});

module.exports = mongoose.model('Cliente', clienteSchema);