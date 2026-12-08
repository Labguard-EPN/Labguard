import { Router } from 'express'
import { registrar, login, perfil, cambiarRol } from '../controllers/auth.controller.js'
import { verificarToken, verificarRol } from '../middlewares/auth.js'

const router = Router()

router.post('/registro', registrar)
router.post('/login', login)
router.get('/perfil', verificarToken, perfil)
router.patch('/usuarios/:id/rol', verificarToken, verificarRol('administrador'), cambiarRol)

export default router
