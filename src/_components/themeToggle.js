'use client'

import { useTheme } from "next-themes";
import { LuSunMoon,LuSun } from "react-icons/lu";


export default function ThemeToggle(){
   const {theme, setTheme} = useTheme();
    return(
        <div className="w-[50px] h-[50px] absolute flex justify-center items-center top-10 right-10 left rounded-full bg-[#FFFFFF] dark:bg-[#383737] shadow-xl dark:shadow-[#494949] shadow-[#a4a4a4] inset-shadow-2xs">
            <div className="flex justify-center align-center my-auto">
                <button className="m-auto" onClick={()=>setTheme(theme === 'light'?'dark':'light')}>
                    {theme==='light'? <LuSunMoon size={30} />:<LuSun size={30}/>}
                </button>
            </div>     
        </div>  
    );
}