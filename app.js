const express = require("express")
const { todosRouter } = require("./routes/todosRoute")
const { TodosService } = require("./services/todosService")
const { AddTodoService } = require("./services/addTodoService")
const { addTodoRoute } = require("./routes/addTodoRoute")


require("dotenv").config()
const app = express()

app.locals.services = {
    todos : new TodosService(),
    addTodo : new AddTodoService()
}

const Port = process.env.PORT || 4000;

app.use(express.json())
app.use(express.urlencoded({ extended: true })); 
app.set('view engine', 'ejs');

app.use("/", todosRouter)
app.use("/todos", addTodoRoute)


app.listen(Port, () => {
    console.log(`Server is Running on Port ${Port}`);
})
