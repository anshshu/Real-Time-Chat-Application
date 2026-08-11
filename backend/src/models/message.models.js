import mongoose from "mongoose"
const messageScehema=new mongoose.Schema(
  {
    senderId:{
      type:mongoose.Types.ObjectId,
      ref:"User",
      required:true
    },
    receiverId:{
      type:mongoose.Types.ObjectId,
      ref:"User",
      required:true
    },
    text:{
      type:String,
    },
    image:{
      type:String,
    },

  },{timestamps:true}
)

const Message=mongoose.model("Message",messageScehema)
export default Message;