import User from "../models/User.js";
import bcrypt from "bcrypt";

export const registerUser = (req, res) => {
    res.render('register');
};
export const storeUser = async (req, res) => {
    const hashPassword = await bcrypt.hash(req.body.password, 10);

    await User.create({
        ...req.body,
        password: hashPassword,
    });
    res.redirect('/');
};