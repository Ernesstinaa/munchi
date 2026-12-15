
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/database");

// Importar las rutas
const authRoutes = require("./routes/authRoutes");
const foodRoutes = require("./routes/foodRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        mensaje: "API de Munchi funcionando correctamente"
    });
});

// Conectar las rutas
app.use("/api/auth", authRoutes);
app.use("/api/foods", foodRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/users", userRoutes);

// Iniciar servidor
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(
                `Servidor funcionando en http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error(
            "Error al iniciar el servidor:",
            error.message
        );

        process.exit(1);
    }
};

startServer();
