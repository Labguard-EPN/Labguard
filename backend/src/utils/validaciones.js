export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const PASSWORD_MIN = 8

// Devuelve un mensaje de error o null si todo está bien
export const validarPassword = (password) => {
    if (typeof password !== 'string' || password.length < PASSWORD_MIN) {
        return `La contraseña debe tener al menos ${PASSWORD_MIN} caracteres`
    }
    return null
}

export const validarRegistro = ({ nombre, apellido, cedula, email, password }) => {
    const campos = { nombre, apellido, cedula, email, password }
    const faltantes = Object.keys(campos).filter(c => typeof campos[c] !== 'string' || !campos[c].trim())
    if (faltantes.length) return `Faltan campos obligatorios: ${faltantes.join(', ')}`
    if (!EMAIL_REGEX.test(email)) return 'El email no es válido'
    if (!/^\d{10}$/.test(cedula)) return 'La cédula debe tener 10 dígitos'
    return validarPassword(password)
}
