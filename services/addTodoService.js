const fs = require("fs").promises
const path = require("path")


class AddTodoService {
    async addTodo(newTodo) {
        try {
            const filePath = path.join(__dirname, "..", "db", "todos.json")
            const fileData = await fs.readFile(filePath, "utf-8")
            const todos = fileData ? JSON.parse(fileData) : [];

            const todoWithId = {
                id: Date.now(),
                text: newTodo.text || newTodo.title,
                completed: false
            };

            todos.push(todoWithId);

            await fs.writeFile(filePath, JSON.stringify(todos, null, 2), "utf-8");
            return todos
        } catch (error) {
            console.log("Data Reading Error:", error);
            return [];
        }
    }
    
    }

module.exports.AddTodoService = AddTodoService