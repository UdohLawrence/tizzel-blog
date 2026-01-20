import express from 'express';
import ejs from 'ejs';
import bodyParser from 'body-parser';
import connectToDB from './config/db.js';
import dotenv from 'dotenv';
import BlogPost from "./models/BlogPost.js";

const app = express();
dotenv.config();

const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', async (req, res) => {
    const blogposts = await BlogPost.find({});
    res.render('index', {blogposts});
});
app.get('/about', (req, res) => {
    res.render('about');
});
app.get('/contact', (req, res) => {
    res.render('contact');
});
app.get('/post/:id', async (req, res) => {
    const blogpost = await BlogPost.findById(req.params.id);
    console.log(blogpost);
    res.render('post', {blogpost});
});
app.post('/post', async (req, res) => {
    console.log(req.body);
    await BlogPost.create(req.body);
    res.status(201);
    res.redirect('/');
});
app.get('/post/new', (req, res) => {
    res.render('create');
});

// app.listen(3000, () => {
//     connectToDB();
//     console.log("App listening on port 3000!");
// });
connectToDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
    });
});