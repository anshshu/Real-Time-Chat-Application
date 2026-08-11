import toast from "react-hot-toast";
import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import {io} from "socket.io-client";

const BASE_URL=import.meta.env.MODE === "development" ?  "http://localhost:3001":"/";
export const useAuthStore=create((set,get)=>({
authUser:null, 
isSigningUp:false,
isLoggingIng:false,
isUpdatingProfile:false,
isCheckingAuth:true,
onlineUsers:[],
socket:null,
checkAuth:async ()=>{
  try {
    const res=await axiosInstance.get("/auth/check");
    set({authUser:res.data});
      get().connectSocket();

    
  } catch (error) {
    console.log("Error occur in checkAuth:",error)
    set({authUser:null})
    
  }finally{
    set({isCheckingAuth:false});
  }
},
signup:async (data)=>{
set({isSigningUp:true});
try {
  const res=await axiosInstance.post("/auth/signup",data);
  set({authUser:res.data});
  get().connectSocket();
  console.log("the user deatils are:",res.data)
  toast.success("Account created Successfully..");
} catch (error) {
  console.log("Error occur in signup function",error)
  toast.error(error.response.data.message);
  
}finally{
  set({isSigningUp:false});
  
}
},
logout:async()=>{
  try {
    // const res=await axiosInstance.post("/auth/logout");
    await axiosInstance.post("/auth/logout");
    set({authUser:null});
    toast.success("Logged out Successfully..");
    get().disconnectSocket();
    
  } catch (error) {
    toast.error(error.response.data.message)
    
  }
},

login:async(data)=>{
  set({isLoggingIng:true})
  try {
    const res=await axiosInstance.post("/auth/login",data);
    set({authUser:res.data})
      get().connectSocket();

    console.log("user login details are",res.data)
    toast.success("Account Login Successfully....");
  } catch (error) {
    console.log("error occur in login component...",error.message)
    toast.error(error.response.data.message)
    
  }finally{
    set({isLoggingIng:false})
    
  }

},
updateProfile:async(data)=>{
  set({isUpdatingProfile:true});
  try {
    const res=await axiosInstance.put("auth/update-profile",data);
    set({authUser:res.data});
    toast.success("Profile Image updated Successfully..")
    
  } catch (error) {
    console.log("Error occur in updateProfile function",error.message)
    toast.error(error.response.data.message);
    
  }finally{
    set({isUpdatingProfile:false});

  }

},
connectSocket:()=>{
  const {authUser}=get();
  if(!authUser || get().socket?.connected) return ;
  const socket=io(BASE_URL,{
    query:{
      userId:authUser._id,
    },
  });
  socket.connect();

  set({socket:socket});
  socket.on("getOnlineUsers",(userIds)=>{
    set({onlineUsers:userIds})
  })
},
disconnectSocket:()=>{
if(get().socket?.connected) get().socket.disconnect();

},

}));