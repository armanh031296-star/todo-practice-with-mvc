const fs = require("fs").promises;
class ApiController {
  async AddTodo(req, res) {
    const { body } = req;
    const { Addtodo, filepath } = req.app.locals.services.api;

    try {
      const todos = await Addtodo(body);
      await fs.writeFile(filepath("db", `todos.json`), JSON.stringify(todos));
      res.status(200).redirect("/profile");
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
  async DeleteTodo(req, res) {
    const { Delete, filepath } = req.app.locals.services.api;
    const { id } = req.params;

    const todos = await Delete(id);
    console.log(todos);

    await fs.writeFile(filepath("db", "todos.json"), JSON.stringify(todos));
    res.status(200).json("OK");
  }
  async ChangeTodo(req, res, next) {
    const { Change, filepath } = req.app.locals.services.api;
    const { id } = req.params;
    const {title}= req.body

    try {
      const Todos = await Change(id,title);

      await fs.writeFile(filepath("db", "todos.json"),JSON.stringify(Todos));
      res.status(200).json("OK");
    } catch (error) {
      res.status(500).json(error);
    }
  }
}

module.exports = ApiController;
