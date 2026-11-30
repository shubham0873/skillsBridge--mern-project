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