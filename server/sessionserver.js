import express from 'express';
import cookieParser from 'express';
const app = express();
app.use(cookieParser());

app.get('/set-cookie', (req, res) => {
    res.cookie('usuario', 'maria', { maxAge: 60000 });
    res.send('cookie definido!');
});

app.get('/get-cookie', (req, res) => {
    res.send(`Usuario: ${req.cookies.usuario}`);
});
app.listen(3000, () => console.log('Servidor rodando na porta 3000'));