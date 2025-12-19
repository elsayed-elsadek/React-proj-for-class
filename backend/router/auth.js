import express from 'express';
import User from '../model/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';




const router = express.Router();

// register route
router.post("/register" ,async (req, res) =>{

try{
    const {name , email ,password}=req.body;

    // if user exists
    const user = await User.findOne({email});
    if(user){
        return res.status(400).json({success : false ,message: "User already exists"});
    };

    const hashPassord = await bcrypt.hash(password ,10);

    const newUser = new User({
        name,
        email,
        password : hashPassord, 
    });

    await newUser.save();
    res.status(201).json({success : true , message: "User registered successfully"});
    
}catch (err) {
    if (err.name === 'ValidationError') {
        return res.status(400).json({ success: false, message: err.message });
    }
    
    console.error(err); 
    
    res.status(500).json({ success: false, message: "Internal Server Error" });
}

});


// login route
router.post("/login" ,async (req, res) =>{

try{
    const { email ,password}=req.body;
    // if user exists
    const user = await User.findOne({email});
    if(!user){
        return res.status(400).json({success : false ,message: "User not exists"});
    };

const isMatch = await bcrypt.compare(password , user.password);

if(!isMatch){
    return res.status(400).json({success : false ,message: "Invalid credentials"});
}
   
const token= jwt.sign({ id: user._id }, "secretkeyofsecproj123@#", { expiresIn: '5h' });

    res.status(201).json({success : true , token, user:{name: user.name}, message: "User login successfully"});
    
}catch(err){
    console.error(err);
    res.status(500).json({ success: false, message: "Error while user login" });

}

});

export default router;