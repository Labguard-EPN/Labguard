import bcrypt from 'bcrypt'
import Usuario from '../models/Usuario.js'
import { validarRegistro, validarIdHuella, validarPerfil } from '../utils/validaciones.js'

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

export const obtenerUsuario = async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.params.id).select('-password')
        if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' })
        res.json(usuario)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el usuario', error: error.message })
    }
}

export const actualizarUsuario = async (req, res) => {
    try {
        const { nombre, apellido, cedula, email, rol } = req.body ?? {}

        const error = validarPerfil({ nombre, apellido, cedula, email })
        if (error) return res.status(400).json({ mensaje: error })

        const rolesValidos = Usuario.schema.path('rol').enumValues
        if (rol !== undefined && !rolesValidos.includes(rol)) {
            return res.status(400).json({ mensaje: `Rol no válido. Opciones: ${rolesValidos.join(', ')}` })
        }
        if (req.params.id === req.usuario.id && rol !== undefined && rol !== 'administrador') {
            return res.status(400).json({ mensaje: 'No puedes quitarte tu propio rol de administrador' })
        }

        const cambios = Object.fromEntries(
            Object.entries({ nombre, apellido, cedula, email, rol })
                .filter(([, v]) => v !== undefined)
                .map(([k, v]) => [k, v.trim()])
        )
        const usuario = await Usuario.findByIdAndUpdate(req.params.id, cambios, { returnDocument: 'after', runValidators: true }).select('-password')
        if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' })

        res.json({ mensaje: 'Usuario actualizado', usuario })
    } catch (error) {
        if (error.code === 11000) return res.status(400).json({ mensaje: 'El email o la cédula ya están registrados' })
        res.status(500).json({ mensaje: 'Error al actualizar el usuario', error: error.message })
    }
}

// Desactivación lógica: el registro no se borra, así se conserva el historial
export const cambiarEstado = async (req, res) => {
    try {
        const { activo } = req.body ?? {}
        if (typeof activo !== 'boolean') return res.status(400).json({ mensaje: 'El campo activo debe ser true o false' })
        if (req.params.id === req.usuario.id && !activo) {
            return res.status(400).json({ mensaje: 'No puedes desactivar tu propia cuenta' })
        }

        const usuario = await Usuario.findByIdAndUpdate(req.params.id, { activo }, { returnDocument: 'after' }).select('-password')
        if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' })

        res.json({ mensaje: activo ? 'Usuario activado' : 'Usuario desactivado', usuario })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al cambiar el estado', error: error.message })
    }
}
