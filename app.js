const express = require("express")
const mongoose = require("mongoose")
require("dotenv/config")
const cors = require("cors")
require('dns').setServers(['8.8.8.8', '1.1.1.1']);//imp
const mySelfRoute = require("./routes/mySelfRoutes")


const app = express()

app.use(express.json())
app.use(cors())

app.get("/", (req,res)=>{
res.send("home")
})
app.use("/api/mySelf",mySelfRoute)

const express = require("express")
const mongoose = require("mongoose")
require("dotenv/config")
const cors = require("cors")
require('dns').setServers(['8.8.8.8', '1.1.1.1']);//imp
const mySelfRoute = require("./routes/mySelfRoutes")


const app = express()

app.use(express.json())
app.use(cors())

app.get("/", (req,res)=>{
res.send("home")
})
app.use("/api/mySelf",mySelfRoute)

app.listen(process.env.PORT || 5000)

async function db() {
    try {
        const res = await mongoose.connect(process.env.DB)
        console.log(res.STATES.connected);
    } catch (error) {
        console.log(error.message);
    }
}

db()

async function db() {
    try {
        const res = await mongoose.connect(process.env.DB)
        console.log(res.STATES.connected);
    } catch (error) {
        console.log(error.message);
    }
}

db()
