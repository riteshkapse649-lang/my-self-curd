const {getMySelt,postMySelf,putMySelf,deleteMySelf} = require("../controller/mySelfController")

const route = require("express").Router()

route.get("/",getMySelt)
route.post("/",postMySelf)
route.put("/:id",putMySelf)
route.delete("/:id",deleteMySelf)

module.exports = route