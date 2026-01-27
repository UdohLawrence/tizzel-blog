import express from 'express';
import ejs from 'ejs';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import fileUpload from 'express-fileupload';

const PORT = process.env.PORT || 3000;

import connectToDB from './config/db.js';
import requestLogger from "./middleware/logger.js";
import postRouter from "./routes/postRoutes.js";
import userRoutes from "./routes/userRoutes.js";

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

app.get('/', (req, res) => {
    res.redirect('/post')
});
app.use('/post', postRouter);
app.use('/user', userRoutes);

connectToDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
    });
});