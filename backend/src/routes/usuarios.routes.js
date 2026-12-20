import { Router } from 'express'
import { crearUsuario, listarUsuarios } from '../controllers/usuarios.controller.js'
import { verificarToken, verificarRol } from '../middlewares/auth.js'

const router = Router()

router.use(verificarToken, verificarRol('administrador'))

router.post('/', crearUsuario)
router.get('/', listarUsuarios)

export default router
