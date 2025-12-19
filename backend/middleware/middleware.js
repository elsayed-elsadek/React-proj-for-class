import jwt from "jsonwebtoken";
import User from "../model/User.js";

const middleware = async (req , res , next)=> {
try{
    const token = req.headers.authorization?.split(" ")[1];
    if(!token){
        return res.status(401).json({ success: false, message: "No token provided" });
    }   
  const decoded = jwt.verify(token, "secretkeyofsecproj123@#");

const user = await User.findById(decoded.id);

    console.log("decoded.id:", decoded.id);
console.log("found user:", await User.findById(decoded.id));


if (!user) {

  return res.status(401).json({
    success: false,
    message: "User not found"
  });
}

req.user = {
  id: user._id,
  name: user.name
};

next();

}
catch(err){
        return res.status(500).json({ success: false, message: "please login" });
}
}

export default middleware;