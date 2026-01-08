const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.post('/login', (req, res) => {
    const email = req.body.email;
    const conteudo = `E-mail: ${email} | Data: ${new Date().toLocaleString()}\n`;

    fs.appendFile('logins.txt', conteudo, (err) => {
        if (err) throw err;
        console.log('>>> Dados salvos com sucesso!');
    });

    res.redirect('https://www.epicgames.com');
});

app.listen(3000, () => {
    console.log('SERVIDOR ONLINE: http://localhost:3000');
});