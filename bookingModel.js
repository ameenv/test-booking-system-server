const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
    name: {
        type: String
    },
    email : {
        type: String,
        required: true
    },
    serviceType : {
        type: String
    },
    bookingDate : {
        type: String
    },
    status : {
        type: String
    },
    amount : {
        type: String
    }
})

const serviceBooking = mongoose.model("booking", bookingSchema)
module.exports = serviceBooking