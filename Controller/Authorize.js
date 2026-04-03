

exports.authorize=(...role)=>{
    return (req,res,next)=>{
        if(!role.includes(req.userDetails.role)){
            res.status(403).json({message:"user does not have access to use this page or forbidden page"});

        }
        next();
    }
}