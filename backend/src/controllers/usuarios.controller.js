import bcrypt from 'bcrypt'
import Usuario from '../models/Usuario.js'
import { validarRegistro, validarIdHuella } from '../utils/validaciones.js'

export const crearUsuario = async (req, res) => {
    try {
        const { nombre, apellido, cedula, email, password, rol, idHuella } = req.body ?? {}

        const error = validarRegistro({ nombre, apellido, cedula, email, password }) || validarIdHuella(idHuella)
        if (error) {
            return res.status(400).json({ mensaje: error })
        }

        const rolesValidos = Usuario.schema.path('rol').enumValues
        if (rol !== undefined && !rolesValidos.includes(rol)) {
            return res.status(400).json({ mensaje: `Rol no válido. Opciones: ${rolesValidos.join(', ')}` })
        }

        const existe = await Usuario.findOne({
            $or: [{ email: email.toLowerCase() }, { cedula }, ...(idHuella ? [{ idHuella }] : [])]
        })
        if (existe) {
            return res.status(400).json({ mensaje: 'El email, la cédula o la huella ya están registrados' })
        }

        const usuario = await Usuario.create({
            nombre,
            apellido,
            cedula,
            email,
            rol,
            idHuella,
            password: await bcrypt.hash(password, 10)
        })

        res.status(201).json({ mensaje: 'Usuario creado', id: usuario._id })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear el usuario', error: error.message })
    }
}

export const listarUsuarios = async (req, res) => {
    try {
        const filtro = req.query.rol ? { rol: String(req.query.rol) } : {}
        const usuarios = await Usuario.find(filtro).select('-password').sort({ createdAt: -1 })
        res.json(usuarios)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al listar los usuarios', error: error.message })
    }
}
