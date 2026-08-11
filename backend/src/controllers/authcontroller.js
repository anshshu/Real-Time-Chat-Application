import bcryptjs from 'bcryptjs';
import { generateToken } from "../lib/util.js";
import User from "../models/user.model.js";
import cloudinary from '../lib/cloudinary.js';
export const signup=async (req,res)=>{
  const {fullName,email,password}=req.body;
  try {
    if(!fullName || !email || !password){
      return res.status(400).json({message:"please enter the full details.."});
    }
    if(password.length<6){
      return res.status(400).json({message:"Password must be more than 6 characters..."})
    }
    const user=await User.findOne({email})
    if(user) return res.status(400).json({message:"Email already exists..."});
    const salt=await bcryptjs.genSalt(10);
    const hashedPassword=await bcryptjs.hash(password,salt)//here password will be converted or encripted in some text like="hg4hih99493900pwi--" like this..
    const newUser=new User({
      fullName:fullName,
      email:email,
      password:hashedPassword
    })
    if(newUser){
      //generate jwt token
      await newUser.save();
      generateToken(newUser._id,res)
      return res.status(201).json({
        _id:newUser._id,
        fullName:newUser.fullName,
        email:newUser.email,
        profilePic:newUser.profilePic
      });
    }
    else{
      return res.status(400).json({message:"invalid user data.."});
    }
    
  } catch (error) {       
    console.log("error occur during user authentication..",error.message);
    return res.status(500).json({message:"Internal Server Error.."})
  }
}
export const login=async (req,res)=>{
  const {password,email}=req.body;
 try {
  const auth=await User.findOne({email})
  if(!auth){
    return res.status(400).json({message:"invalid email..."})
  }

  const isPasswordCorrect=await bcryptjs.compare(password,auth.password);
  if(!isPasswordCorrect){
    return res.status(400).json({message:"Invalid credentials"});
  }
  generateToken(auth._id,res);
res.status(200).json({
  _id:auth._id,
  email:auth.email,
  fullName:auth.fullName,
  profilePic:auth.profilePic,

})

 } catch (error) {
   console.log("error in logging controller..",error.message)
   return  res.status(500).json({message:"Internal error"})
 }
}
export const logout=(req,res)=>{
  // res.send("welcome to  logout page")
  try {
    res.cookie("jwt","",
      {maxAge:0}
    )
    return res.status(200).json({message:"Logout succcessfully.."});
    
  } catch (error) {
    console.log("error occur during logout..:",error.message);
    return res.status(500).json({message:"Internal server error.."});
    
  }

}

export const updateprofilePic=async (req,res)=>{
  try {
    const {profilePic}=req.body;
    const userId=req.user._id;
    if(!profilePic){
      return res.status(400).json({message:"profile pic is not provided.."})
    }
    const uploadresponse=await cloudinary.uploader.upload(profilePic)
    const updateUser=await User.findByIdAndUpdate(userId,{profilePic:uploadresponse.secure_url},{new:true});
    return res.status(200).json(updateUser);
  } catch (error) {
    console.log("error updating profile pic:",error.message);
    return res.status(500).json({message:"Internal server error.."});
  }
}

export const checkAuth=(req,res)=>{
try {
  return res.status(200).json(req.user);
} catch (error) {
  console.log("Error in chechAuth controller",error.message);
 return  res.status(500).json({message:"Internal server error"});
  
}
}