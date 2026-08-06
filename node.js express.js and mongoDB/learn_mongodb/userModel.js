const mongoose = require('mongoose')
mongoose.connect("mongodb+srv://backend-js:xDZbv1EpTEBjuqEY@backend-js.wrxl35y.mongodb.net/practice_mongodb")
const userSchema = mongoose.Schema({
    name : String,
    username : String,
    email : String
})

module.exports = mongoose.model('user',userSchema)