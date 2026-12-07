// Crea el primer administrador o asciende a uno existente.
// Uso: npm run crear-admin -- correo@ejemplo.com
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Usuario from '../models/Usuario.js'

dotenv.config()

const email = process.argv[2]?.toLowerCase()
if (!email) {
    console.log('Uso: npm run crear-admin -- correo@ejemplo.com')
    process.exit(1)
}

await mongoose.connect(process.env.MONGODB_URI)

const usuario = await Usuario.findOneAndUpdate({ email }, { rol: 'administrador' }, { returnDocument: 'after' })

if (usuario) {
    console.log(`${usuario.email} ahora es administrador`)
} else {
    console.log(`No existe un usuario con el email ${email}. Primero regístralo en /api/auth/registro`)
}

await mongoose.disconnect()
