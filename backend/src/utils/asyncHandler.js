<<<<<<< HEAD
// HOF --> Higher Order Functions
function asyncHandler(fn) {
  return async (req, res, next) => {
    try {
      await fn(req, res, next);
    } catch (err) {
      next(err); // This will call error middleware
    }
  };
}

export default asyncHandler;
=======
// HOF --> Higher Order functions

function asyncHandler(fn){
    return async(req,res,next) =>{
        try{
            await fn(req,res,next);
        } catch(err){
            next(err); // This will call error middlrware
        }
    };
}

export default asyncHandler;


 
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1
