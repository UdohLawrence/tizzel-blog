import express from 'express';
import {loginPage, loginUser, registerUser, storeUser} from "../controllers/userController.js";

const router = express.Router();

router.get('/register', registerUser)
router.post('/register', storeUser)
router.get('/login', loginPage)
router.post('/login', loginUser)
export default router;