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
export const loginUser = async (req, res) => {
    const {username, password} = req.body;

    try {
        const user = await User.findOne({username: username}).exec();

        const hash = user.password;
        if (user){
            bcrypt.compare(password, hash, (err, isMatch) => {
                if(isMatch) {
                    res.redirect('/');
                } else {
                    // console.log(err);
                    return res.redirect('/user/login');
                }
            });
        }
    } catch(error) {
        console.error(error);
        // return res.redirect('/user/login');
    }
}
export const loginPage = (req, res) => {
    return res.render('login');
};