const express = require('express')
const bookingController = require('./bookingController')

const route = new express.Router()

route.post('/add-booking', bookingController.addBooking)

route.get('/get-booking', bookingController.getAllBooking)

route.delete('/booking/delete/:id', bookingController.deleteBooking)

module.exports = route