const GlobalServices = require("./GlobalServices");
const bcrypt = require("bcryptjs")

class authServices extends GlobalServices {
  async checkEmail(value, email) {
    const users = await super.readDb("db", "users.json");
    if (value === "register") {
      if (users.some((u) => u.email === email)) {
        throw new Error("Email already exist");
      }
      return true;
    } else if (value === "login") {
      const user = users.find((u) => u.email === email);

      if (!user) {
        throw new Error("uncorrected login or password");
      }

      return user;
    }
  }

  async hashPassword(password){

    const hashPassword = await bcrypt.hash(password,10)
    return hashPassword

  }

  async addNewuser (newUser){
    const users= await super.readDb("db","users.json")
    newUser.id = new Date().getTime().toString()

    users.push(newUser)
    return users
  }

  async comparePassword(password,user){

    const isMatch = await bcrypt.compare(password,user.password)

    if(!isMatch){
      throw new Error("passwor or login unncorected")
    }
    return true

  }

  async CheckAuthUser(id){
  
    const users = await super.readDb("db","auth.json")
      
       const find = users.some(u=> u.id === id)
       if(find){
        return true
       }
       else{
        throw new Error("Person not autoriazated")
       }
  }

}


module.exports = authServices