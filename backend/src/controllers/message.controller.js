import cloudinary from "cloudinary";
import User from "../models/user.model.js";
import Message from "../models/message.models.js";
import { getReceiverSocketId, io } from "../lib/socket.js";

//message section related functions..
export const getUsersForSidebars=async(req,res)=>{

  try {
    const loggedInuserId=req.user._id;
    const filterUsers=await User.find({_id:{$ne:loggedInuserId}}).select("-password");
    res.status(200).json(filterUsers);
    
  } catch (error) {
    
  }
};


export const getMessages=async (req,res)=>{
  try {
    const {id:userToChatId}=req.params;
    const myId=req.user._id;
    const messages=await Message.find({

      $or:[{senderId:myId,receiverId:userToChatId},
        {senderId:userToChatId,receiverId:myId}

      ]
    })
    res.status(200).json(messages);
  } catch (error) {
    console.log("error occur in getMessages  controller ",error.message);
    res.status(500).json({error:"Internal server error"});
    
  }
};


export const sendMessage=async(req,res)=>{
  // try {
  //   const {text,image}=req.body;
  //   const {id:receiverId}=req.params;
  //   const senderId=req.user._id;
  //   let imageUrl;
  //   if(image){
  //     //uploading an base64 image to cloudinary
  //     const uploadresponse=await cloudinary.uploader.upload(image);
  //     imageUrl=uploadresponse.secure._url;
  //   }
  //   const newMessage=new Message({
  //     senderId,
  //     receiverId,
  //     text,
  //     image,imageUrl,
  //   });
  //   await newMessage.save();
  //   //todo: realtime functionality goes here => socket.io,,......

  //   res.status(201).json(newMessage)
    
  // } catch (error) {
  //   console.log("error occur in sendMessage  controller ",error.message);
  //   res.status(500).json({error:"Internal server error"}); 
  // }
   try {
    const { text, image } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    let imageUrl;
    if (image) {
      // Upload base64 image to cloudinary
      const uploadResponse = await cloudinary.uploader.upload(image);
      imageUrl = uploadResponse.secure_url;
    }

    const newMessage = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    });

    await newMessage.save();
//real time functionality with socket.io
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    res.status(201).json(newMessage);
  } catch (error) {
    console.log("Error in sendMessage controller: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};