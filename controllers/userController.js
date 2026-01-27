import User from "../models/User.js";
import bcrypt from "bcrypt";

export const registerUser = (req, res) => {
    return res.render('register');
};
export const storeUser = async (req, res) => {
    try {
        const hashPassword = await bcrypt.hash(req.body.password, 10);

        await User.create({
            ...req.body,
            password: hashPassword,
        });
        return res.redirect('/');
    } catch (error) {
        return res.redirect('/user/register');
    }
};
