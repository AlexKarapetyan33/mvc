const express = require("express")
const { TodosController } = require("../controllers/todosController")
const todosController = new TodosController()
const todosRouter = express.Router()


todosRouter.get("/", todosController.getTodos)

module.exports.todosRouter = todosRouter