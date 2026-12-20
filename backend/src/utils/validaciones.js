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

// Actualización parcial: solo se validan los campos enviados
export const validarPerfil = ({ nombre, apellido, cedula, email } = {}) => {
    const campos = { nombre, apellido, cedula, email }
    const enviados = Object.keys(campos).filter(c => campos[c] !== undefined)
    if (!enviados.length) return 'No se enviaron datos para actualizar'

    const invalidos = enviados.filter(c => typeof campos[c] !== 'string' || !campos[c].trim())
    if (invalidos.length) return `Datos no válidos: ${invalidos.join(', ')}`

    if (email !== undefined && !EMAIL_REGEX.test(email.trim())) return 'El email no es válido'
    if (cedula !== undefined && !/^\d{10}$/.test(cedula.trim())) return 'La cédula debe tener 10 dígitos'
    return null
}

export const validarCambioPassword = ({ passwordActual, passwordNueva } = {}) => {
    if (typeof passwordActual !== 'string' || !passwordActual) return 'La contraseña actual es obligatoria'
    if (passwordActual === passwordNueva) return 'La nueva contraseña debe ser distinta a la actual'
    return validarPassword(passwordNueva)
}

export const validarIdHuella = (idHuella) => {
    if (idHuella === undefined) return null
    return Number.isInteger(idHuella) && idHuella > 0 ? null : 'El idHuella debe ser un entero positivo'
}
