const GlobalServices = require("./GlobalServices")


class ApiServices extends GlobalServices {
    async Addtodo(todo){
        const todos = await super.readDb("db","todos.json")
        const newTodo={
             postID: new Date().getTime().toString(),
             created:new Date().toLocaleString(),
             ...todo
        }
        todos.push(newTodo)
        return todos
       
    }
    async Delete(postID){
        const todos = await super.readDb("db","todos.json")
        return todos.filter(t=> t.postID !== postID)

    }
    async Change(postID,value){
        
        const todos = await super.readDb("db","todos.json")

        const todo = todos.find(t=> t.postID ===postID)

    

        todo.updated = new Date().toLocaleString()
        todo.title = value
        

        return todos

    }
}

module.exports= ApiServices