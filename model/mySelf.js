const mongoose = require("mongoose")

const mySelfSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    gread:{
        type:String,
        required:true
    }
}, {timestamps:true})

module.exports = mongoose.model("mySelf",mySelfSchema)