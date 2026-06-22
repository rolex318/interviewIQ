import jwt from "jsonwebtoken"


const isAuth = async (req,res,next) => {
    try {
        let {token} = req.cookies

        if(!token){
            return res.status(401).json({message:"User is not authenticated (token missing)"})
        }

        let verifyToken;
        try {
            verifyToken = jwt.verify(token, process.env.JWT_SECRET)
        } catch (jwtError) {
            console.error("JWT Verification failed:", jwtError.message);
            return res.status(401).json({message:`Invalid or expired token: ${jwtError.message}`})
        }
        
        if(!verifyToken){
            return res.status(401).json({message:"user does not have a valid token"})
        }
        req.userId = verifyToken.userId

        next()
   

    } catch (error) {
        console.error("isAuth middleware error:", error);
        return res.status(500).json({message:`isAuth error ${error.message || error}`})
    }
    
}

export default isAuth