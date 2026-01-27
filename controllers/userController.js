import User from "../models/User.js";

export const registerUser = (req, res) => {
    res.render('register');
};
export const storeUser = async (req, res) => {
    await User.create(req.body);
    res.redirect('/');
};