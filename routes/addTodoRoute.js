const express = require("express")
const { AddTodoController } = require("../controllers/addTodoController")
const addTodoController = new AddTodoController()
const addTodoRoute = express.Router()


addTodoRoute.post("/", addTodoController.addTodo)


module.exports.addTodoRoute = addTodoRoute