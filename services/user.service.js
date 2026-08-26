import bcrypt from " bcrypt";
import User from "../models/User.js";

const SALT_ROUNDS=10;

export const createUser = async({email,password})=>{
    const existingUser = await User.findOne({email});
    if(existingUser){
        const error = new Error('Email already registered');
        error.statusCode = 409;
        throw error;
    }
    const hashPassword = await bcrypt.hash(password,SALT_ROUNDS);
    try{
        const user = await User.create({email,password:hashPassword});
        return user;
    } catch (err) {
        throw err;
    }
}

export const findUserByEmail = async (email)=>{
    return User.findOne({email}).select('+password');
}

export const comparePassword = async (candidate,hash)=>{
    return bcrypt.compare(candidate,hash);
};