Funcionalidades

 Usuarios
- Registro de usuarios.
- Inicio y cierre de sesión.
- Autenticación mediante JSON Web Token (JWT).
- Contraseñas protegidas mediante bcrypt.
- Rutas protegidas para usuarios autenticados.
Alimentos
- Registrar alimentos.
- Consultar los alimentos guardados.
- Editar y eliminar alimentos.
- Asignar categorías.
- Indicar cantidad y tipo de conservación.
- Registrar fechas de vencimiento.
- Estimar automáticamente el vencimiento de determinados alimentos.
- Identificar alimentos vencidos, próximos a vencer y en buen plazo.
- Filtrar y buscar alimentos.

Categorías
- Crear categorías.
- Consultar categorías.
- Modificar categorías.
- Eliminar categorías.
- Evitar eliminar categorías que tengan alimentos asociados.

Tecnologías utilizadas

Frontend
- React
- JavaScript
- Vite
- React Router DOM
- CSS
- Context API
- Hooks de React (`useState`, `useEffect`)

Backend
- Node.js
- Express
- JavaScript
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- CORS
- dotenv


Requisitos previos

Para ejecutar el proyecto se necesita:

- Node.js y npm.
- Una base de datos MongoDB.
- Una conexión a MongoDB Atlas o una instancia local de MongoDB.
