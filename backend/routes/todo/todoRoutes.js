const express = require ("express")
const authMiddleware = require("../../middlewares/auth/authMiddleWare")
const {createTodo,deleteTodo} = require("../../controllers/todo/todoController")
const router = express.Router()

router.post("/addtodo",authMiddleware,createTodo)
router.delete("/deletetodo/:id",authMiddleware,deleteTodo)

module.exports = router