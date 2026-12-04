<<<<<<< HEAD
import jwt from "jsonwebtoken";

async function authMiddleware(req, res, next) {
  const token = req.cookies?.token;

  // Checking if there is no token
  if (!token) {
    return res.status(404).send({ success: false, message: "Token Not Found" });
  }
  // Decoding token
  const userPayload = jwt.verify(token, process.env.JWT_SECRET);

  if (!userPayload) {
    return res.status(400).send({ success: false, message: "Invalid Token" });
  }

  // Storing userData inside the user key of req
  req.user = userPayload;
  next();
}

export default authMiddleware;
=======
async function authMiddleware(req,res,next) {
    const token= req.cookies?.token;
    if(!token){
        return res.status(404).send({success: false , message: "Token Not Found"})
    }


    //  Deconding token 
    const userPayload = JsonWebTokenError.verify(token,process.env.JWT_SECRET)

    if(!userPayload){
        return res.status(400).send({success:false,message:"invalid TOken"})
    }


    //  Storing UserData inside  the key of req
    res.user=userPayload
    next()
}

export default authMiddleware;
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1
