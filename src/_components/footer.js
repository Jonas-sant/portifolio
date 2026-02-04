'use client'
import {useState} from 'react';
import { AiOutlineGithub,AiOutlineLinkedin,AiOutlineInstagram} from "react-icons/ai";

export default function Footer(){
    const date = new Date();
    const ano = date.getFullYear();

    const [socialIcons,setSocialIcons] = useState([
                {
                    name: 'Github',   
                    logo: <AiOutlineGithub size={20}/>,
                    link: 'https://github.com/Jonas-sant'   
                },
                {
                    name: 'Linkedin',   
                    logo: <AiOutlineLinkedin size={20}/>,
                    link: 'https://www.linkedin.com/in/jonas-santos97/'   
                },
                {
                    name: 'Instagram',   
                    logo: <AiOutlineInstagram size={20}/>,
                    link: 'https://www.instagram.com/jonas.santos1997/'   
                },
        
            ]);
    return(
        <footer>
            <div className=" font-semibold text-gray-400 text-center flex items-center justify-center">
                <span>Jonas Santos &copy; {ano} </span>
            </div>
            <div className="flex justify-center gap-3 pb-2 m-auto mt-2 w-[15%]">
                    {socialIcons.map((item,index)=>(
                            <a key={index} 
                                href={item.link} 
                                target="_blank"
                                className=" bg-slate-50 text-gray-400 p-1 rounded shadow-lg dark:bg-[#353333] dark:text-white">
                                    {item.logo}
                            </a>
                        ))}
                </div>
        </footer>
    );
}
