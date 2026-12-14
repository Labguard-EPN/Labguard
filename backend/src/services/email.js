// Envío de correos con la API HTTP de Brevo (Render gratuito bloquea SMTP).
// Si no hay BREVO_API_KEY (desarrollo), el correo se muestra en la consola.
export const enviarCorreo = async ({ para, asunto, html }) => {
    if (!process.env.BREVO_API_KEY) {
        console.log(`\n[correo de prueba] Para: ${para}\nAsunto: ${asunto}\n${html}\n`)
        return
    }

    const respuesta = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
            'api-key': process.env.BREVO_API_KEY,
            'content-type': 'application/json'
        },
        body: JSON.stringify({
            sender: { name: 'LabControl', email: process.env.EMAIL_FROM },
            to: [{ email: para }],
            subject: asunto,
            htmlContent: html
        })
    })

    if (!respuesta.ok) {
        throw new Error(`Brevo respondió ${respuesta.status}: ${await respuesta.text()}`)
    }
}
