import path from "path";
import BlogPost from "../models/BlogPost.js";

const __dirname = import.meta.dirname;

export const getAllPosts = async (req, res) => {
    const blogposts = await BlogPost.find({});
    res.render('index', {blogposts});
    console.log(__dirname);
}

export const storePost = (req, res) => {
    let image = req.files.image;

    image.mv(path.resolve(__dirname, 'public/img', image.name), async (error) => {
        await BlogPost.create({
            ...req.body,
            datePosted: Date.now(),
            image: '/img/' + image.name
        });
        res.status(201);
    });
    res.redirect('/post');
}
export const getPostById = async (req, res) => {
    const blogpost = await BlogPost.findById(req.params.id);
    res.render('post', {blogpost});
}
export const newPost = (req, res) => {
    res.render('create');
}