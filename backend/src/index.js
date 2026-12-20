import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import conectarDB from './config/db.js'
import authRoutes from './routes/auth.routes.js'
import usuariosRoutes from './routes/usuarios.routes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// Orígenes permitidos (separados por coma). Si no se define, se permite cualquiera (solo desarrollo)
const origenes = process.env.CORS_ORIGIN?.split(',').map(o => o.trim()).filter(Boolean)
app.use(cors({ origin: origenes?.length ? origenes : '*' }))
app.use(express.json())

app.get('/', (req, res) => {
    res.send('API funcionando')
})

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/usuarios', usuariosRoutes)

conectarDB()

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`)
})
