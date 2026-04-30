import { useEffect } from "react";
import { CATEGORIES } from "../config/env";

export const useInfiniteScroll = (callback , dependency) => {
    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight;
            const clientHeight = window.innerHeight ;
            if(scrollTop + clientHeight >= scrollHeight - 300){
                callback();
            }
        }
        window.addEventListener("scroll", handleScroll,{passive:true});
        return () => {
            window.removeEventListener("scroll", handleScroll);
        }
    },dependency)
}