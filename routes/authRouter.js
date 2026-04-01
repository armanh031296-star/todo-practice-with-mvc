const express = require('express')
const authController = require('../controllers/authController')
const auth = new authController()
const router = express.Router()

router.post('/register',auth.register)
router.post("/login",auth.login)
router.delete("/logout/:id",auth.Logout)


module.exports.authRouter = router