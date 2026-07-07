class AddTodoController {
    async addTodo(req, res, next) {
        const { body } = req
        const todos = await req.app.locals.services.addTodo.addTodo(body)
        res.redirect("/")
    }
}

module.exports.AddTodoController = AddTodoController