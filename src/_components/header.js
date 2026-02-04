'use client'

import Image from 'next/image';
import { useState } from 'react';
import Presentation_image from '../../public/assets/img/Presentation_foto.svg';
import { AiOutlineGithub,AiOutlineLinkedin,AiOutlineInstagram} from "react-icons/ai";
import DevApps from '../../public/assets/img/dev_apps.svg';
import DevSis from '../../public/assets/img/dev_sis_web.svg';
import DevScreens from '../../public/assets/img/prot_screens.svg';


export default function Header(){

        const [socialIcons,setSocialIcons] = useState([
            {
                name: 'Github',   
                logo: <AiOutlineGithub size={35}/>,
                link: 'https://github.com/Jonas-sant'   
            },
            {
                name: 'Linkedin',   
                logo: <AiOutlineLinkedin size={35}/>,
                link: 'https://www.linkedin.com/in/jonas-santos97/'   
            },
            {
                name: 'Instagram',   
                logo: <AiOutlineInstagram size={35}/>,
                link: 'https://www.instagram.com/jonas.santos1997/'   
            },
    
        ]);

    return (
        <header>
            {/* Hero Mobile */}
            <div className="md:hidden p-3">
                <Image 
                    src={Presentation_image}
                    alt='Foto Jonas Santos'
                />
                <div className="text-center">
                    <h1 className="text-[2.6rem] font-bold uppercase">Jonas Santos</h1>
                    <span className="text-[1.2rem] font-semibold">Desenvolvedor Web & Mobile</span>
                </div>
                <div className="flex justify-center gap-3 w-full  m-auto mt-2">
                    {socialIcons.map((item,index)=>(
                            <a key={index} 
                                href={item.link} 
                                target="_blank"
                                className="w-[45px] p-1 rounded shadow-lg dark:bg-[#383737] dark:text-white">
                                    {item.logo}
                            </a>
                        ))}
                </div>
            </div>

            {/* Hero Médio */}
            <section className="hidden md:block mt-[4%]">
                <div className="flex w-[80%] rounded-2xl shadow-2xl mt-3 pb-[3%] m-auto p-4">
                        <div className='w-[60%] my-auto'>
                            <div className="pl-[30px]">
                                <h1 className="text-[3.5rem] font-bold uppercase">Jonas Santos</h1>
                                <span className="text-[1.6rem] font-semibold">Desenvolvedor Web & Mobile</span>
                                <p className="text-[1.2rem] w-[80%]">Desenvolvedor Full Stack focado no desenvolvimento de aplicações Web e Mobile, desde a prototipação.</p>
                            </div>
                            <div className="flex gap-3 w-full  m-auto mt-4 pl-[30px]">
                                {socialIcons.map((item,index)=>(
                                        <a key={index} 
                                            href={item.link} 
                                            target="_blank"
                                            className="w-[45px] p-1 rounded shadow-lg dark:bg-[#383737] dark:text-white">
                                                {item.logo}
                                        </a>
                                    ))}
                            </div>
                        </div>
                        <div>
                            <Image 
                                src={Presentation_image}
                                alt='Foto Jonas Santos'
                                width={550}
                            />
                        </div>
                </div>
                <div className="w-[60%] rounded-xl shadow-2xl p-[.5%] m-auto mt-[-3%] flex bg-[#F1F5F6] dark:bg-[#383737] dark:text-white">
                    <div className='flex justify-center items-center border-r-2 border-r-gray-900/10 dark:border-r-neutral-200/10'>
                        <h3 className="uppercase font-bold text-[1.2rem] text-center px-2">Em que posso ajudar</h3>
                    </div>
                    <div>
                        <ul className="flex">
                            <li className="flex flex-col justify-center items-center text-center">
                                <Image 
                                    src={DevSis}
                                    alt='Foto Jonas Santos'
                                    width={45}
                                />
                                <span className="font-semibold text-[.9rem] w-[80%]">Desenvolvimento de Sites e Sistemas Web</span>     
                            </li>
                            <li className="flex flex-col justify-center items-center text-center">
                                <Image 
                                    src={DevApps}
                                    alt='Foto Jonas Santos'
                                    width={45}
                                />
                                <span className="font-semibold text-[.9rem] w-[80%]">Desenvovimento de aplicativos</span>
                            </li>
                            <li className="flex flex-col justify-center items-center text-center">
                                <Image 
                                    src={DevScreens}
                                    alt='Foto Jonas Santos'
                                    width={45}
                                />
                                <span className="font-semibold text-[.9rem] w-[80%]">Prototipação de telas</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </header>
    );

}