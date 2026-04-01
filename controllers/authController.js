const { log } = require("console");
const GlobalServices = require("../services/GlobalServices");

const fs = require("fs").promises;
class authController {
  async register(req, res) {
    const { body } = req;
    const { checkEmail, hashPassword, addNewuser, filepath } =
      await req.app.locals.services.auth;
    try {
      const email = await checkEmail("register", body.email);
      const hash = await hashPassword(body.password);
      body.password = hash;
      const newUsers = await addNewuser(body);

      await fs.writeFile(
        filepath("db", "users.json"),
        JSON.stringify(newUsers),
      );

      res.status(200).redirect("/login");
    } catch (err) {
      res.status(500).json({ err: err.message });
    }
  }

  async login(req, res) {
    const { body } = req;
    const { filepath, checkEmail, comparePassword } =
      await req.app.locals.services.auth;

    try {
      const user = await checkEmail("login", body.email);
      const hash = await comparePassword(body.password, user);
      await fs.writeFile(filepath("db", "auth.json"), JSON.stringify([user]));
      res.status(200).redirect("/profile");
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  async Logout(req, res) {
    const { filepath, CheckAuthUser } = await req.app.locals.services.auth;
    const { id } = req.params;
     
    try{
      const authUser = await CheckAuthUser(id)
      
     await fs.writeFile(filepath("db","auth.json"),JSON.stringify([]))
      res.status(200).json("ok")

    }catch(err){
      res.status(500).json({message:err.message})

    }
  }
}

module.exports = authController;
