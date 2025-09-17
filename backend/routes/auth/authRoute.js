const express = require("express");
const { registerControllers, loginControllers, logoutController } = require("../../controllers/auth/authControllers");
const routes = express.Router()

routes.post("/register",registerControllers)
routes.post("/login",loginControllers)
routes.post("/logout",logoutController)

module.exports = routes;
