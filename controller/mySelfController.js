const MySelf = require("../model/mySelf")

exports.getMySelt = async (req,res) => {
    try {
        const data = await MySelf.find()
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true, message:error.message})
    }
}

exports.postMySelf = async (req,res) => {
    try {
        const data = await MySelf.create(req.body)
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errros:true,message:error.message})
    }
}

exports.putMySelf = async (req,res) => {
    try {
        const data = await MySelf.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.deleteMySelf = async (req,res) => {
    try {
        const data = await MySelf.findByIdAndDelete(req.params.id)
        res.json({errros:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}