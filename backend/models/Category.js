
const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },

    descripcion: {
        type: String,
        default: ""
    },

    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Category", categorySchema);
