class TodosController {
    async getTodos(req, res, next) {
        const todos = await req.app.locals.services.todos.getTodos()
         res.render("index", {todos})
    }
}

module.exports.TodosController = TodosController