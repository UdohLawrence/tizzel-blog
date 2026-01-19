import express from 'express';
import ejs from 'ejs';
import connectToDB from './config/db.js';
import dotenv from 'dotenv';

const app = express();
dotenv.config();

const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));

app.get('/', (req, res) => {
    //res.send("Welcome to Tizzel Blog!");
    res.render('index');
});
app.get('/about', (req, res) => {
    res.render('about');
});
app.get('/contact', (req, res) => {
    res.render('contact');
});
app.get('/post', (req, res) => {
    res.render('post');
});
app.get('/posts/new', (req, res) => {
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