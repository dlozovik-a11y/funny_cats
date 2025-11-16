import * as express from "express";
import * as path from "path";

const app = express();
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

const port: number = 3000;

// При локальном запуске:
// const backendUrl = "http://localhost:3001";
// При запуске через Docker:
const backendUrl = "http://backend:3001";

app.get('/', async (req, res) => {
    try {
        const response = await fetch(`${backendUrl}/cat_get`);
        const data = await response.json();

        res.render('index.jade', { title: "KITTY Frontend", cat_url: data.url });
    } catch (error) {
        res.render('index.jade', { title: "KITTY Frontend", cat_url: '' });
    }
});

app.listen(port, () => {
    console.log(`Frontend app listening on port ${port}`)
});
