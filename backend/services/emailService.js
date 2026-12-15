
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Enviar correo de verificación
const enviarCorreoVerificacion = async (email, token) => {
    const enlace = `http://localhost:5173/verificar-email/${token}`;

    await transporter.sendMail({
        from: `"Munchi" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Verificá tu cuenta de Munchi",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 30px; background-color: #fffafd; border-radius: 15px;">
                <h1 style="color: #e85b91; text-align: center;">¡Bienvenida a Munchi!</h1>

                <p style="color: #44333c; font-size: 16px;">
                    Gracias por registrarte. Para comenzar a organizar tus alimentos,
                    necesitamos verificar tu correo electrónico.
                </p>

                <div style="text-align: center; margin: 30px 0;">
                    <a href="${enlace}"
                       style="background-color: #e85b91; color: white; padding: 15px 25px; text-decoration: none; border-radius: 10px;">
                        Verificar mi correo
                    </a>
                </div>

                <p style="color: #777; font-size: 13px;">
                    Si no creaste una cuenta en Munchi, podés ignorar este correo.
                </p>
            </div>
        `
    });
};

module.exports = {
    enviarCorreoVerificacion
};
