'use client'
import { AiOutlineWhatsApp } from "react-icons/ai";
export default function BtnWatsapp(){
    return(
        <a href={'https://wa.me/55019995186637'} target="_blank" className="bg-green-600 w-[50px] h-[50px] rounded-[8px] bottom-5 right-5 flex justify-center items-center fixed cursor-pointer z-5">
            <AiOutlineWhatsApp size={35} className="text-white"/>
        </a>
    );
}