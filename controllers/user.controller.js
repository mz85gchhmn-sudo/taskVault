import {validateSignup,validateLogin} from '../validators/user.validators.js';
import {createUser,findUserByEmail,comparePassword} from '../services/user.service.js';

export const signup= async(req,res)=>{
    const result = validateSignup(req.body);
    if(!result.success) return res.status(400).json({errors:result.error.errors.map(e=>e.message)});
    try{
        const user = await createUser(result.data);
        const userResponse = user.toObject();
        delete userResponse.password;
        return res.status(201).json({user:userResponse});
    } catch (err){
        return res.status(err.statusCode ||500).json({error:err.message});
    }
};

export const login =async (req,res)=>{
    const result = validateLogin(req.body);
    if(!result.success){
        return res.status(400).json({errors:result.error.errors.map(e=>e.message)});
    }

    try{
        const {email,password}=result.data;
        const user = await findUserByEmail(email);

        const isMatch = await comparePassword(password,user.password);
        if(!isMatch){
            return res.status(401).json({error:'Invalid email or password'});
        }
        const token = generateToken({id:user._id,email:user.email});
        return res.status(200).json({token});
    } catch (err){
        return res.status(500).json({error:'Something went wrong'});
    }
}