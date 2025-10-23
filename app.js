import express from 'express';
import path from 'path';
import { PATH } from './config/paths.js';

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(PATH.views));
app.use(express.static(path.join(PATH.public)));

app.all('/', (req, res) => {
    res.render('home');
})

const port = 8080;

app.listen(port, () => {
    console.log('Server started');
    console.log(`Listening port ${port}`)
})