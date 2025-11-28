import { Router } from 'express'
import { registrarUsuario, obtenerUsuario, login , blogs, usuarios } from '../controllers/index.controller.js'

const router = Router()

// Rutas del módulo usuarios
router.post('/registrar', registrarUsuario); 
router.post('/login', login); 
router.get('/blogs', blogs);
router.get('/usuarios', usuarios);

router.get('/usuarios/:id', obtenerUsuario);

export default router