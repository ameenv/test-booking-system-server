require('dotenv').config
const mongoose = require('mongoose')

const connectToMongoDB = () => {
    // const CONNECT_STRING = process.env.CONNECTION
    const CONNECT_STRING = 'mongodb+srv://ameenvg_db_user:admin123@cluster0.odi29yp.mongodb.net/servicebooking?appName=Cluster0'
    mongoose.connect(CONNECT_STRING)
    .then((res) => {
        console.log('Connected to mongodb')
    })
    .catch((error) => {
        console.log(`MongoDB connection failed ${error}`)
    })
}

module.exports = connectToMongoDB