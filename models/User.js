import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        email:{
            type:String,
            required:true,
            unique:true,
            trim:true,
            lowercase:true,
            match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
        },
        password:{
            type:String,
            required:true,
            minlength:8,
            select:false
        }
    },
    {timestamps:true}
)

export default mongoose.model('User',userSchema);