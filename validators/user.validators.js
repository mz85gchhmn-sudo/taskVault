import  {z} from "zod";

const signupSchema = z.object({
    email:z.string().trim().email('Invalid Email format'),
    password:z.string().min(8,"password min 8 char long").max(20,"pass max 20 char long")
});

const loginSchema = z.object({
    email:z.string().trim().email("Invalid email format"),
    password:z.string().min(1,"password required")
})

export const validateSignup = (data)=> signupSchema.safeParse(data);
export const validateLogin = (data)=> loginSchema.safeParse(data);