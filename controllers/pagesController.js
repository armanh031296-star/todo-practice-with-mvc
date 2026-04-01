class pagesController {
   async home(req,res){
        res.status(200).render("home")
    }

    async login(req,res){
        res.status(200).render("login")
    }

    async register(req,res){
        res.status(200).render("register")
    }

    async profile(req,res){
        const {profileUser} =  req.app.locals.services.pages
        const {user,userTodos} = await profileUser()
        res.status(200).render("profile",{user,userTodos})
    }
}

module.exports = pagesController