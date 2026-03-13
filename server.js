const express = require('express');
const app = express();
const port = 3000;


app.use(express.urlencoded({ extended: true }));


let storedName = '';


app.get('/', (req, res) => {
    res.send(`
        <h2>Welcome</h2>
        <p>Please enter your name to receive a greeting.</p>
        <form action="/greet" method="POST">
            <input type="text" name="userName" placeholder="Enter your name" required>
            <button type="submit">Get Greeting</button>
        </form>
    `);
});


app.post('/greet', (req, res) => {
    storedName = req.body.userName; 
    res.redirect('/hello');         
});


app.get('/hello', (req, res) => {
    res.send(`
        <h1>Hello, ${storedName}!</h1>
        <br>
        <a href="/">Go Back</a>
    `);
});


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});