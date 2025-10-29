require('dotenv').config
const express = require('express')
const cors = require('cors')

const connectToMongoDB = require('./dbConnect')

const route = require('./routers')

const bookingServer = express()

bookingServer.use(cors())
bookingServer.use(express.json())
connectToMongoDB()

bookingServer.use(route)

bookingServer.listen(3000, () => {
    console.log("Servcer running @ port 3000")
})