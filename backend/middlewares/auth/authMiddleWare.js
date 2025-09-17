const jwt = require("jsonwebtoken")
const User = require("../../model/userModel")

const authMiddleware = async( req,res,next) => {

    const token = req.headers.authorization?.split(" ")[1]

    if(!token){
        return res.status(401).json({sucess:false,message : "No Token Provided"})
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = await User.findById(decoded._id).select("-password")
        next()

    } catch (error) {
        return res.status(401).json({sucess:false,message: "Invalid Token"})
    }
}

module.exports = authMiddleware