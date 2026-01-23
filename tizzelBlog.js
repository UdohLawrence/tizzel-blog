import express from 'express';
import ejs from 'ejs';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import fileUpload from 'express-fileupload';
import path from 'path';

const __dirname = import.meta.dirname;
const PORT = process.env.PORT || 3000;

import connectToDB from './config/db.js';
import BlogPost from "./models/BlogPost.js";
import requestLogger from "./middleware/logger.js";
import validateNewPost from "./middleware/validateNewPost.js";

const app = express();
dotenv.config();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(requestLogger);
app.use(fileUpload({
    limits: { fileSize: 50 * 1024 * 1024 },
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', async (req, res) => {
    const blogposts = await BlogPost.find({});
    res.render('index', {blogposts});
    console.log(__dirname);
});
app.get('/about', (req, res) => {
    res.render('about');
});
app.get('/contact', (req, res) => {
    res.render('contact');
});
app.post('/post', validateNewPost, (req, res) => {
    let image = req.files.image;

    image.mv(path.resolve(__dirname, 'public/img', image.name), async (error) => {
        await BlogPost.create({
            ...req.body,
            datePosted: Date.now(),
            image: '/img/' + image.name
        });
        res.status(201);
    });
    res.redirect('/');
});
app.get('/post/new', (req, res) => {
    res.render('create');
});
app.get('/post/:id', async (req, res) => {
    const blogpost = await BlogPost.findById(req.params.id);
    res.render('post', {blogpost});
});
connectToDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
    });
});