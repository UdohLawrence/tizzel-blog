import express from 'express';
const app = express();

app.get('/', (req, res) => {
    res.send("Welcome to Tizzel Blog!");
});

app.listen(3000, () => {
    console.log("App listening on port 3000!");
});