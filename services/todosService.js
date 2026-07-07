const fs = require("fs").promises
const path = require("path")

class TodosService {
    async getTodos() {
        try {
            const filePath = path.join(__dirname, "..", "db", "todos.json")
            const todos = await fs.readFile(filePath, "UTF-8")
            return JSON.parse(todos)
        } catch (error) {
            console.log("Data Reading Error:", error);
            return [];
        }
    }
}

module.exports.TodosService = TodosService