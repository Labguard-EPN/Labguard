import { Router } from 'express'
import { crearUsuario, listarUsuarios, obtenerUsuario, actualizarUsuario, cambiarEstado } from '../controllers/usuarios.controller.js'
import { verificarToken, verificarRol } from '../middlewares/auth.js'

const router = Router()

router.use(verificarToken, verificarRol('administrador'))

router.post('/', crearUsuario)
router.get('/', listarUsuarios)
router.get('/:id', obtenerUsuario)
router.patch('/:id', actualizarUsuario)
router.patch('/:id/estado', cambiarEstado)

export default router
