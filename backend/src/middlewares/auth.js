import jwt from 'jsonwebtoken'
import Usuario from '../models/Usuario.js'

// Verifica el token y que el usuario siga existiendo y activo. El rol se toma de la base de datos
export const verificarToken = async (req, res, next) => {
    const header = req.headers.authorization

    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Token no proporcionado' })
    }

    try {
        const { id } = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET)
        const usuario = await Usuario.findById(id).select('rol activo')

        if (!usuario || !usuario.activo) {
            return res.status(401).json({ mensaje: 'Usuario no válido o desactivado' })
        }

        req.usuario = { id: usuario._id.toString(), rol: usuario.rol }
        next()
    } catch (error) {
        res.status(401).json({ mensaje: 'Token no válido o expirado' })
    }
}

// Permite el acceso solo a los roles indicados. Va después de verificarToken
export const verificarRol = (...roles) => {
    return (req, res, next) => {
        if (!req.usuario || !roles.includes(req.usuario.rol)) {
            return res.status(403).json({ mensaje: 'No tienes permiso para esta acción' })
        }
        next()
    }
}
