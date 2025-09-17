const User = require("../../model/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")

module.exports.registerControllers = async (req, res) => {
  const { userName, email, password } = req.body;

  try {
    //check all input
    if (!userName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    //check if user is already exist
    const alreayUser = await User.findOne({ email });

    if (alreayUser) {
      return res.status(409).json({
        success: false,
        message: "user is already exist",
      });
    }

    //hash password
    const hashPassword = await bcrypt.hash(password, 10);

    //create new user
    const user = new User({
      userName,
      email,
      password: hashPassword,
    });

    //save user
    await user.save();

    return res.status(201).json({
      success: true,
      message: "User Registered Sucessfully",
      user: {
        id: user._id,
        name: user.userName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports.loginControllers = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // 2. Find user by email
    const alreadyUser = await User.findOne({ email });
    if (!alreadyUser) {
      return res.status(401).json({
        success: false,
        message: "User not found, please register",
      });
    }

    // 3. Compare password
    const isMatch = await bcrypt.compare(password, alreadyUser.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // 4. Generate JWT
    const token = jwt.sign(
      { _id: alreadyUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );


    //generate refresh token
    const refreshToken = jwt.sign(
      { _id: alreadyUser._id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "7d" }
    );
    //save refresh token in db for black listing
    alreadyUser.refreshToken = refreshToken
    await alreadyUser.save()

    // 5. Return response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: alreadyUser._id,
        userName: alreadyUser.userName,
        email: alreadyUser.email,
      },
      token,
      refreshToken
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports.refreshTokenController = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(401).json({
      success: false,
      message: "Refresh token required",
    });
  }

  try {
    // Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    // Optionally: check if token matches the one in DB
    const user = await User.findById(decoded._id);
    if (!user || user.refreshToken !== refreshToken) {
      return res.status(403).json({
        success: false,
        message: "Invalid refresh token",
      });
    }

    // Generate new access token
    const newAccessToken = jwt.sign(
      { _id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    return res.status(200).json({
      success: true,
      accessToken: newAccessToken,
    });
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: "Invalid or expired refresh token",
    });
  }
};

module.exports.logoutController = async (req, res) => {
  const { refreshToken } = req.body;

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    await User.findByIdAndUpdate(decoded._id, { $unset: { refreshToken: "" } });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid token",
    });
  }
};


