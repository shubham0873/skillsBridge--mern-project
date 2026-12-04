<<<<<<< HEAD
const errorMiddleware = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const errorMessage = err.message || "Internal Server Error";

  return res.status(statusCode).send({
    success: false,
    message: errorMessage,
  });
};

export default errorMiddleware;
=======
const errorMiddleware = (err,req,res,next)=> {
    const statusCode = err.statusCode || 500;
    const errorMessage = err.errorMessage || "Internal Server Error";

    return res.status(statusCode).send({
        success: false,
        message: errorMessage
    })
}

export default errorMiddleware
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1
