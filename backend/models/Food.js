
const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },

    descripcion: {
        type: String,
        default: ""
    },

    fechaVencimiento: {
        type: Date,
        required: true
    },
    
    tipoConservacion: {
    type: String,
    enum: ["heladera", "alacena"],
    default: "heladera"
},

    cantidad: {
        type: Number,
        default: 1,
        min: 1
    },

    categoria: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },

    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Food", foodSchema);

