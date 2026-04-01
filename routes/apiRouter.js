const express = require("express")
const ApiController = require("../controllers/apiController")
const router = express.Router()
const api = new ApiController()

router.post("/todos",api.AddTodo)
router.delete("/todos/:id",api.DeleteTodo)
router.patch("/todos/:id",api.ChangeTodo)


module.exports.apiRouter =router