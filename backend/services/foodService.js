
const Food = require("../models/Food");
const Category = require("../models/Category");
const expirationRules = require("../config/expirationRules");

// Calcular el estado de vencimiento de un alimento
const calcularEstado = (fechaVencimiento) => {
    const hoy = new Date();
    const vencimiento = new Date(fechaVencimiento);

    const hoyUTC = Date.UTC(
        hoy.getUTCFullYear(),
        hoy.getUTCMonth(),
        hoy.getUTCDate()
    );

    const vencimientoUTC = Date.UTC(
        vencimiento.getUTCFullYear(),
        vencimiento.getUTCMonth(),
        vencimiento.getUTCDate()
    );

    const diasRestantes = Math.ceil(
        (vencimientoUTC - hoyUTC) / (1000 * 60 * 60 * 24)
    );

    if (diasRestantes < 0) {
        return "vencido";
    }

    if (diasRestantes <= 2) {
        return "por vencer";
    }

    return "en buen plazo";
};

// Obtener todos los alimentos de un usuario
const getFoods = async (
    usuarioId,
    estadoFiltro,
    categoriaFiltro,
    nombreFiltro,
    conservacionFiltro
) => {
 const filtros = {
    usuario: usuarioId
};

if (conservacionFiltro) {
    filtros.tipoConservacion = conservacionFiltro;
}
    // Filtrar por categoría
    if (categoriaFiltro) {
        const categoria = await Category.findOne({
            _id: categoriaFiltro,
            usuario: usuarioId
        });

        if (!categoria) {
            throw new Error("La categoría no existe");
        }

        filtros.categoria = categoriaFiltro;
    }

    // Buscar por nombre
    if (nombreFiltro) {
        filtros.nombre = {
            $regex: nombreFiltro.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
            $options: "i"
        };
    }

    const alimentos = await Food.find(filtros)
        .populate("categoria", "nombre")
        .sort({ fechaVencimiento: 1 });

    const alimentosConEstado = alimentos.map((alimento) => {
        return {
            ...alimento.toObject(),
            estado: calcularEstado(alimento.fechaVencimiento)
        };
    });

    if (estadoFiltro) {
        return alimentosConEstado.filter((alimento) => {
            return alimento.estado === estadoFiltro;
        });
    }

    return alimentosConEstado;
};
// Obtener un alimento por su ID
const getFoodById = async (foodId, usuarioId) => {
    const alimento = await Food.findOne({
        _id: foodId,
        usuario: usuarioId
    }).populate("categoria", "nombre");

    if (!alimento) {
        throw new Error("Alimento no encontrado");
    }
return {
    ...alimento.toObject(),
    estado: calcularEstado(alimento.fechaVencimiento)
};
};

// Crear un alimento con vencimiento automatico
const createFood = async (datos, usuarioId) => {

    const categoria = await Category.findOne({
        _id: datos.categoria,
        usuario: usuarioId
    });

    if (!categoria) {
        throw new Error("La categoria no existe");
    }

if (typeof datos.nombre !== "string" || !datos.nombre.trim()) {
    throw new Error("El nombre del alimento es obligatorio");
}

const nombre = datos.nombre
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const reglasOrdenadas = Object.keys(expirationRules).sort(
    (a, b) => b.length - a.length
);

const reglaEncontrada = reglasOrdenadas.find((alimento) => {
    return nombre === alimento || nombre.startsWith(alimento + " ");
});

const regla = reglaEncontrada
    ? expirationRules[reglaEncontrada]
    : null;

let fechaVencimiento = datos.fechaVencimiento;
let tipoConservacion = datos.tipoConservacion;

if (!fechaVencimiento) {
    if (!regla) {
        throw new Error(
            "No tenemos un vencimiento estimado para este alimento"
        );
    }

    fechaVencimiento = new Date();
    fechaVencimiento.setDate(
        fechaVencimiento.getDate() + regla.dias
    );

    tipoConservacion = regla.conservacion;
}
const nuevoAlimento = await Food.create({
    ...datos,
    fechaVencimiento,
    tipoConservacion,
    usuario: usuarioId
});
return {
    ...nuevoAlimento.toObject(),
    estado: calcularEstado(nuevoAlimento.fechaVencimiento)
};
};

// Actualizar un alimento
const updateFood = async (foodId, datos, usuarioId) => {

    if (datos.categoria) {
        const categoria = await Category.findOne({
            _id: datos.categoria,
            usuario: usuarioId
        });

        if (!categoria) {
            throw new Error("La categoria no existe");
        }
    }
    const alimentoActual = await Food.findOne({
    _id: foodId,
    usuario: usuarioId
});

if (!alimentoActual) {
    throw new Error("Alimento no encontrado");
}

if (datos.nombre && datos.tipoConservacion === undefined) {
    const nombre = datos.nombre
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const reglasOrdenadas = Object.keys(expirationRules).sort(
        (a, b) => b.length - a.length
    );

    const reglaEncontrada = reglasOrdenadas.find((alimento) => {
        return nombre === alimento || nombre.startsWith(alimento + " ");
    });

    if (reglaEncontrada) {
        datos.tipoConservacion =
            expirationRules[reglaEncontrada].conservacion;
    }
}
if (datos.nombre !== undefined) {
    if (typeof datos.nombre !== "string" || !datos.nombre.trim()) {
        throw new Error("El nombre del alimento no puede estar vacío");
    }

    datos.nombre = datos.nombre.trim();
}
const datosActualizados = {};
const camposPermitidos = [
    "nombre",
    "descripcion",
    "fechaVencimiento",
    "cantidad",
    "categoria",
    "tipoConservacion"
];
camposPermitidos.forEach((campo) => {
    if (datos[campo] !== undefined) {
        datosActualizados[campo] = datos[campo];
    }
});

const alimento = await Food.findOneAndUpdate(
    {
        _id: foodId,
        usuario: usuarioId
    },
    datosActualizados,
    {
        new: true,
        runValidators: true
    }
);

if (!alimento) {
    throw new Error("Alimento no encontrado");
}

return {
    ...alimento.toObject(),
    estado: calcularEstado(alimento.fechaVencimiento)
};
};

// Eliminar un alimento
const deleteFood = async (foodId, usuarioId) => {

    const alimento = await Food.findOneAndDelete({
        _id: foodId,
        usuario: usuarioId
    });

    if (!alimento) {
        throw new Error("Alimento no encontrado");
    }

    return alimento;
};

module.exports = {
    getFoods,
    getFoodById,
    createFood,
    updateFood,
    deleteFood
};
