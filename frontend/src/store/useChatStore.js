import React from 'react'
import {create } from 'zustand'
import { axiosInstance } from "../lib/axios.js";
import toast from 'react-hot-toast';
import { useAuthStore } from './useAuthStore.js';
export const useChatStore = create((set,get)=>({
    messages:[],
    users:[],
    selectUser:null,
    isUserLoading:false,
    isMessagesLoading:false,
 getuser:async()=>{
    set({isUserLoading:true})
    try {
        const res=await axiosInstance.get("/messages/users");
        set({users:res.data});
        
    } catch (error) {
        toast.error(error.response.data.message);
        
    }
    finally{
        set({isUserLoading:false});
        
    }
},
getMessages: async (userId)=>{
    set({isMessagesLoading:true});
    try {
        const res=await axiosInstance.get(`/messages/${userId}`)
        set({messages:res.data})
    } catch (error) {
        // toast.error(error.response.data.message);
        //  toast.error(error.response.data.message);
        //  toast.error(error.message);
        //  toast.error(error?.response?.data?.message || error.message || "Something went wrong");
            console.log("Error occur in getMessage...:",error)

        
    }finally{
        set({isMessagesLoading:false});
    }
 
},

sendMessage:async (messageData)=>{
    const {selectUser,messages}=get();

    try {
        const res=await axiosInstance.post(`/messages/send/${selectUser._id}`,messageData);
        set({messages:[...messages,res.data]});
        
    } catch (error) {
            console.log("Error occur in sendMessage :",error)

        // toast.error(error.response.data.message);
        //  toast.error(error?.response?.data?.message || error.message || "Something went wrong");  
         toast.error(error.response.data.message);
    }
},
subscribeToMessages:()=>{
    const {selectUser}=get();
    if(!selectUser) return;
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const socket=useAuthStore.getState().socket;
    //optimize this one later
    socket.on("newMessage",(newMessage)=>{
        const isMessageSentFromSelectetedUser=newMessage.senderId === selectUser._id;
        if(!isMessageSentFromSelectetedUser) return;
        set({
            messages:[...get().messages,newMessage],
        })
    });
},
unsubscribeFromMessages:()=>{
    const socket=useAuthStore.getState().socket;
    socket.off("newMessage");
},

//todo:optimize it later...//note: not optimization neede any more
setSelectedUser: (selectedUser)=>(set({selectUser:selectedUser}))

})) ;
 



