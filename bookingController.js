const serviceBooking = require('./bookingModel')

exports.addBooking = async (req, res) => {
    console.log('inside addBooking')

    const { name, email, serviceType, bookingDate, status, amount } = req.body
    const existingBooking = await serviceBooking.findOne({ email: email })
    if (existingBooking) {
        res.status(406).json('user all readiny exists')
    }
    else {
        try {
            const newBooking = new serviceBooking({ name, email, serviceType, bookingDate, status, amount })
            await newBooking.save()
            res.status(200).json(newBooking)
        } catch (error) {
            res.status(401).json(`add booking filaed ${error}`)
        }
    }

}

exports.editBooking = async (req, res) => {

    // const {name, email, serviceType, bookingDate, status, amount} = req.body
    // const existingBooking = await serviceBooking.findOne({email: email})
    // if(existingBooking){
    //     res.status(406).json('user all readiny exists')
    // }
    // else {
    //     try {
    //         const newBooking = new serviceBooking({name, email, serviceType, bookingDate, status, amount})
    //         await newBooking.save()
    //         res.status(200).json(newBooking)
    //     } catch (error) {
    //          res.status(401).json(`add booking filaed ${error}`)
    //     }
    // }

}

exports.getAllBooking = async (req, res) => {
    console.log('inside getAllBooking')

    try {
        const allBookings = await serviceBooking.find()
        res.status(200).json(allBookings)
    } catch (error) {
        res.status(401).json(`getAllBooking ${error}`)
    }
}

exports.deleteBooking = async (req, res) => {
    console.log('inside deleteBooking')

    const {id} = req.params
    try {
        const deleted = await serviceBooking.findByIdAndDelete({_id: id})
        res.status(200).json(deleted)
    } catch (error) {
        res.status(401).json(`getAllBooking ${error}`)
    }
}