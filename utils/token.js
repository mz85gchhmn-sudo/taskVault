import jwt from "jsonwebtoken";

export const generateToken = (payload)=>{
    return jwt.sing(payload.process.env.JWT_SECRET,{
        expiresIn:JWT_EXPIRY
    });
}

export const verifyToken = (token)=>{
    return jwt.verify(token,process.env.JWT_SECRET);
}