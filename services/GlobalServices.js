const path = require("path")
const fs = require("fs").promises

class GlobalServices {
  async readDb(...args){

    const data = JSON.parse(await fs.readFile(path.join(path.resolve(),...args),"utf-8"))

    return data

  }

   filepath(...args){
    return path.join(path.resolve(),...args)
   }
 
}

module.exports = GlobalServices