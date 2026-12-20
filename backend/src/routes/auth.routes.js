import { Router } from 'express'
import { registrar, login, perfil, actualizarPerfil, cambiarPassword, cambiarRol, recuperarPassword, restablecerPassword } from '../controllers/auth.controller.js'
import { verificarToken, verificarRol } from '../middlewares/auth.js'

const router = Router()

router.post('/registro', registrar)
router.post('/login', login)
router.post('/recuperar', recuperarPassword)
router.post('/restablecer/:token', restablecerPassword)
router.get('/perfil', verificarToken, perfil)
router.patch('/perfil', verificarToken, actualizarPerfil)
router.patch('/password', verificarToken, cambiarPassword)
router.patch('/usuarios/:id/rol', verificarToken, verificarRol('administrador'), cambiarRol)

export default router
