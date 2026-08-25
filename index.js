require('dotenv').config() // require is a function that is used to import modules
const express = require('express');
const app = express() // app is variable that holds the express application
const port = 4000 // port is variable that holds the port number 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
}) // req is variable that holds the request object, res is variable that holds the response object
app.get('/twitter', (req, res) => {
  res.send('hiveda.com')
})
app.get('/login', (req, res) => {
  res.send('<h1>Login Page</h1>')
})
app.get('/insta', (req, res) => {
  res.send('<h2>Instagram Page</h2>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
    })

            