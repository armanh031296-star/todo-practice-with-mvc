const { authRouter } = require("../routes/authRouter");
const GlobalServices = require("./GlobalServices");


class pagesServices extends GlobalServices{
    async profileUser(){
        const user = await super.readDb("db","auth.json")
        const todos = await  super.readDb("db","todos.json")
        const userTodos = todos.filter(t=>t.userID === user[0].id)
        

        if(!user[0]){
            throw new Error("you are not autorizated")
        }
        return {
            user:user[0],
            userTodos
        }

    }
}

module.exports= pagesServices