import express from 'express';
import ejs from 'ejs';

const app = express();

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

app.listen(3000, () => {
    console.log("App listening on port 3000!");
});