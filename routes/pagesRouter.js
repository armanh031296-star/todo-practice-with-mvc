const express = require("express")
const pagesController = require("../controllers/pagesController")
const pages = new pagesController()
const router = express.Router()

router.get("/",pages.home)
router.get("/login",pages.login)
router.get("/register",pages.register)
router.get("/profile",pages.profile)




module.exports.pagesRouter = router