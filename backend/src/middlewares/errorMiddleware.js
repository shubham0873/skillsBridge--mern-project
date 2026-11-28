const errorMiddleware = (err,req,res,next)=> {
    const statusCode = err.statusCode || 500;
    const errorMessage = err.errorMessage || "Internal Server Error";

    return res.status(statusCode).send({
        success: false,
        message: errorMessage
    })
}

export default errorMiddleware