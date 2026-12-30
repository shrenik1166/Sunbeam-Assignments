const express = require('express')
require('dotenv').config()
const usersRouter = require('./users')
const booksRouter = require('./books')
const {success, error} = require('./util')

const app = express()
app.use(express.json())
app.use("/users", usersRouter)
app.use("/books", booksRouter)

app.get("/", (req, res) => {
    res.json({status: "success", message: "Server is running"})
})

// error handling middleware 
//  executed only of exception occurs
app.use((err, req, res, next) => {
    console.log("ERROR:", err)
    res.json(error(err.message))
})

const port = Number(process.env.PORT) || 3000

const server = app.listen(port, '0.0.0.0', () => {
    console.log(`server started at http://localhost:${port}`)
})

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${port} is already in use`)
    } else {
        console.error('Failed to start server:', err)
    }
    process.exit(1)
})
