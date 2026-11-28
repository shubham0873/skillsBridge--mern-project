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


 
