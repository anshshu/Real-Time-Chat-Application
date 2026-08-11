import { create } from "zustand";
export const useThemeStore=create((set)=>({
    theme:localStorage.getItem("chat-theme")|| "autumn",
    setTheme:(inputTheme)=>{
        localStorage.setItem("chat-theme",inputTheme);
        set({theme:inputTheme});
    },

})) 