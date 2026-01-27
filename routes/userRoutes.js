import express from 'express';
import {registerUser, storeUser} from "../controllers/userController.js";

const router = express.Router();

router.get('/register', registerUser)
router.post('/register', storeUser)

export default router;