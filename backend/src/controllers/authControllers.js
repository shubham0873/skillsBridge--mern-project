<<<<<<< HEAD
=======

>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1
import userModel from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

async function register(req, res) {
<<<<<<< HEAD
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .send({ success: false, message: "Required Data Not Found" });
  }

  // Checking if email is already registred
  const userData = await userModel.findOne({ email: email });
  if (userData) {
    return res
      .status(400)
      .send({ success: false, message: "User Already Exists" });
  }
  // Hashing user password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Add this new user to database
  const newUser = new userModel({
    name: name,
    email: email,
    password: hashedPassword,
    role: "client",
  });

  // Saving user to db
  const newUserData = await newUser.save();

  return res.send({
    success: true,
    message: "User Registered Successfully",
    data: newUserData,
  });
}

async function login(req, res) {
  const { email, password } = req.body;
  const userData = await userModel.findOne({ email: email });

  // Checking if there is some user with that email
  if (!userData) {
    return res
      .status(400)
      .send({ success: false, message: "Email Or Password is Invalid" });
  }

  const dbUserPassword = userData.password;
  const isPasswordMatch = await bcrypt.compare(password, dbUserPassword);

  // Checking if password is correct
  if (!isPasswordMatch) {
    return res
      .status(400)
      .send({ success: false, message: "Email Or Password is Invalid" });
  }

  // Generate token
  const jwtPayload = { userId: userData._id, role: userData.role };
  const token = jwt.sign(jwtPayload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRY,
  });

  // Send token in cookies
  const isProduction = process.env.MODE == "production";
  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });

  // Send the success respose
  return res.send({ success: true, message: "Login Successfully" });
}
async function logout(req, res) {
  res.clearCookie("token");
  return res.send({ success: true, message: "Logout Successfully" });
}
async function getMe(req, res) {
  return res.send({ success: true, message: "Success", data: req.user });
=======
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res
            .status(400)
            .send({ success: false, massage: "required Data Not Found" });
    }

    // Checking if email is already register
    const userData = await userModel.findOne({ email: email });

    if (userData) {
        return res
            .status(400)
            .send({ success: false, message: "User Already exists" });
    }

    // hashing user password
    const hashedPassword = await bcrypt.hash(password, 10);

    // add this new user to database
    const newUser = new userModel({
        name: name,
        email: email,
        password: hashedPassword,
        role: "client"
    });

    // saving user to db
    const newUserData = await newUser.save();

    return res.send({
        success: true,
        messagen: "User Registered Successfully",
        data: newUserData
    });
}

async function login(req, res) {
    const { email, password } = req.body;
    const userData = await userModel.findOne({ email: email });

    // Checking if there is some user with that email
    if (!userData) {
        return res
            .status(400)
            .send({ success: false, message: "Email or Password is invalid" });
    }

    const dbUserPassword = userData.password;
    const isPasswordMatch = await bcrypt.compare(password, dbUserPassword);

    // checking if password is correct
    if (!isPasswordMatch) {
        return res
            .status(400)
            .send({ success: false, message: "email or password is invalid" });
    }

    // Generate token
    const jwtPayload = { userId: userData._id, role: userData.role };

    const token = jwt.sign(jwtPayload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRY,
    });

    // Send token in cookies
    const isProduction = process.env.MODE == "production";

    res.cookie("token", token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
    });

    // send the success response
    return res.send({
        success: true,
        message: "Login Successfully"
    });
}

async function logout(req, res) {
    res.clearCookie("token");
    return res.send({ success: true, message: "Logout Successfully" });
}

async function getMe(req, res) {
   return res.send({success: true,massage: "Success",data:req.user});
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1
}

export { register, login, logout, getMe };
