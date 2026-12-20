import crypto from 'crypto'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import Usuario from '../models/Usuario.js'
import { enviarCorreo } from '../services/email.js'
import mongoose from 'mongoose'
import { validarRegistro, validarPassword, validarPerfil, validarCambioPassword } from '../utils/validaciones.js'

const MINUTOS_RESET = 30
const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex')

export const registrar = async (req, res) => {
    try {
        // El rol no se toma del cliente: todo registro público es 'estudiante'
        const { nombre, apellido, cedula, email, password } = req.body ?? {}

        const error = validarRegistro({ nombre, apellido, cedula, email, password })
        if (error) {
            return res.status(400).json({ mensaje: error })
        }

        const existe = await Usuario.findOne({ $or: [{ email: email.toLowerCase() }, { cedula }] })
        if (existe) {
            return res.status(400).json({ mensaje: 'El email o la cédula ya están registrados' })
        }

        const passwordCifrada = await bcrypt.hash(password, 10)

        const usuario = await Usuario.create({
            nombre,
            apellido,
            cedula,
            email,
            password: passwordCifrada
        })

        res.status(201).json({ mensaje: 'Usuario registrado', id: usuario._id })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al registrar', error: error.message })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body ?? {}

        if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
            return res.status(400).json({ mensaje: 'Email y contraseña son obligatorios' })
        }

        const usuario = await Usuario.findOne({ email: email.toLowerCase() })
        if (!usuario || !usuario.activo) {
            return res.status(401).json({ mensaje: 'Credenciales incorrectas' })
        }

        const passwordCorrecta = await bcrypt.compare(password, usuario.password)
        if (!passwordCorrecta) {
            return res.status(401).json({ mensaje: 'Credenciales incorrectas' })
        }

        const token = jwt.sign(
            { id: usuario._id, rol: usuario.rol },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        )

        res.json({ mensaje: 'Inicio de sesión correcto', token })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al iniciar sesión', error: error.message })
    }
}

export const perfil = async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.usuario.id).select('-password')
        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' })
        }
        res.json(usuario)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el perfil', error: error.message })
    }
}

// El usuario solo puede cambiar sus datos personales: el rol, el estado y la contraseña no se tocan aquí
export const actualizarPerfil = async (req, res) => {
    try {
        const { nombre, apellido, cedula, email } = req.body ?? {}

        const error = validarPerfil({ nombre, apellido, cedula, email })
        if (error) {
            return res.status(400).json({ mensaje: error })
        }

        const cambios = {}
        if (nombre !== undefined) cambios.nombre = nombre.trim()
        if (apellido !== undefined) cambios.apellido = apellido.trim()
        if (cedula !== undefined) cambios.cedula = cedula.trim()
        if (email !== undefined) cambios.email = email.trim().toLowerCase()

        const repetidos = []
        if (cambios.email) repetidos.push({ email: cambios.email })
        if (cambios.cedula) repetidos.push({ cedula: cambios.cedula })

        if (repetidos.length) {
            const existe = await Usuario.findOne({ _id: { $ne: req.usuario.id }, $or: repetidos })
            if (existe) {
                return res.status(400).json({ mensaje: 'El email o la cédula ya están registrados' })
            }
        }

        const usuario = await Usuario.findByIdAndUpdate(
            req.usuario.id,
            cambios,
            { returnDocument: 'after', runValidators: true }
        ).select('-password')

        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' })
        }

        res.json({ mensaje: 'Perfil actualizado', usuario })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ mensaje: 'El email o la cédula ya están registrados' })
        }
        res.status(500).json({ mensaje: 'Error al actualizar el perfil', error: error.message })
    }
}

export const cambiarPassword = async (req, res) => {
    try {
        const { passwordActual, passwordNueva } = req.body ?? {}

        const error = validarCambioPassword({ passwordActual, passwordNueva })
        if (error) {
            return res.status(400).json({ mensaje: error })
        }

        const usuario = await Usuario.findById(req.usuario.id)
        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' })
        }

        if (!(await bcrypt.compare(passwordActual, usuario.password))) {
            return res.status(401).json({ mensaje: 'La contraseña actual es incorrecta' })
        }

        usuario.password = await bcrypt.hash(passwordNueva, 10)
        await usuario.save()

        res.json({ mensaje: 'Contraseña actualizada' })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar la contraseña', error: error.message })
    }
}

// Solo un administrador puede cambiar el rol de un usuario
export const cambiarRol = async (req, res) => {
    try {
        const { rol } = req.body ?? {}

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ mensaje: 'El id no es válido' })
        }
        const rolesValidos = Usuario.schema.path('rol').enumValues

        if (!rolesValidos.includes(rol)) {
            return res.status(400).json({ mensaje: `Rol no válido. Opciones: ${rolesValidos.join(', ')}` })
        }

        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            { rol },
            { returnDocument: 'after' }
        ).select('-password')

        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' })
        }

        res.json({ mensaje: 'Rol actualizado', usuario })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al cambiar el rol', error: error.message })
    }
}

// Envía un correo con el enlace para restablecer la contraseña
export const recuperarPassword = async (req, res) => {
    const respuestaGenerica = {
        mensaje: 'Si el email está registrado, recibirás un correo con las instrucciones'
    }

    try {
        const { email } = req.body ?? {}
        if (typeof email !== 'string' || !email) {
            return res.status(400).json({ mensaje: 'El email es obligatorio' })
        }

        const usuario = await Usuario.findOne({ email: email.toLowerCase() })
        // Misma respuesta exista o no, para no revelar qué correos están registrados
        if (!usuario || !usuario.activo) {
            return res.json(respuestaGenerica)
        }

        const token = crypto.randomBytes(32).toString('hex')
        usuario.resetToken = hashToken(token)
        usuario.resetTokenExpira = new Date(Date.now() + MINUTOS_RESET * 60 * 1000)
        await usuario.save()

        const enlace = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/restablecer/${token}`

        try {
            await enviarCorreo({
                para: usuario.email,
                asunto: 'Recupera tu contraseña - LabControl',
                html: `
                    <p>Hola ${usuario.nombre},</p>
                    <p>Recibimos una solicitud para restablecer tu contraseña.</p>
                    <p><a href="${enlace}">Haz clic aquí para crear una nueva contraseña</a></p>
                    <p>El enlace vence en ${MINUTOS_RESET} minutos. Si no lo solicitaste, ignora este correo.</p>
                `
            })
        } catch (error) {
            usuario.resetToken = undefined
            usuario.resetTokenExpira = undefined
            await usuario.save()
            console.log('Error al enviar el correo:', error.message)
            return res.status(500).json({ mensaje: 'No se pudo enviar el correo, intenta más tarde' })
        }

        res.json(respuestaGenerica)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al recuperar la contraseña', error: error.message })
    }
}

// Guarda la nueva contraseña si el token es válido y no ha vencido
export const restablecerPassword = async (req, res) => {
    try {
        const { password } = req.body ?? {}

        const error = validarPassword(password)
        if (error) {
            return res.status(400).json({ mensaje: error })
        }

        const usuario = await Usuario.findOne({
            resetToken: hashToken(req.params.token),
            resetTokenExpira: { $gt: new Date() }
        })

        if (!usuario) {
            return res.status(400).json({ mensaje: 'El enlace no es válido o ya venció' })
        }

        usuario.password = await bcrypt.hash(password, 10)
        usuario.resetToken = undefined
        usuario.resetTokenExpira = undefined
        await usuario.save()

        res.json({ mensaje: 'Contraseña actualizada, ya puedes iniciar sesión' })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al restablecer la contraseña', error: error.message })
    }
}
