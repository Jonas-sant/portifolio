'use client'

import Image from 'next/image';
import Astronaut_notbook_mobile from '../../public/assets/img/astronaut_notbook_mobile.svg';
import Astronaut_notbook from '../../public/assets/img/astronaut_with_notbook.svg';

export default function Skills(){
    return(
        <section className="mySkills">
            <h1 className="font-bold text-center text-[1.6rem] my-5 md:text-[2rem] md:mt-[2rem]">Minhas Skills</h1>
            <div className="mr-5 relative md:w-[70%] md:m-auto">
                <ul className="md:flex md:flex-wrap md:gap-16 md:w-[90%]">
                    <li>
                        <h3 className="font-bold ml-4 mt-3 md:text-[1.8rem]">FRONT-END</h3>
                        <div className="flex flex-col pl-5 md:text-[1.2rem]">
                            <span>HTML,CSS & JS</span>
                            <span>Tailwind CSS</span>
                            <span>Bootstrap</span>
                            <span>React JS</span>
                            <span>Next JS</span>
                        </div>
                    </li>
                     <li>
                        <h3 className="font-bold ml-4 mt-3 md:text-[1.8rem]">MOBILE</h3>
                        <div className="flex flex-col pl-5 md:text-[1.2rem]">
                            <span>React Native</span>
                        </div>
                    </li>
                     <li>
                        <h3 className="font-bold ml-4 mt-3 md:text-[1.8rem]">BACK-END</h3>
                        <div className="flex flex-col pl-5 md:text-[1.2rem]">
                            <span>PHP / LARAVEL</span>
                            <span>Node JS</span>
                            <span>Bootstrap</span>
                        </div>
                    </li>
                     <li>
                        <h3 className="font-bold ml-4 mt-3 md:text-[1.8rem]">PROTOTIPAÇÂO</h3>
                        <div className="flex flex-col pl-5 md:text-[1.2rem]">
                            <span>Figma</span>
                        </div>
                    </li>
                    <li>
                        <h3 className="font-bold ml-4 mt-3 md:text-[1.8rem]">BANCO DE DADOS</h3>
                        <div className="flex flex-col pl-5 md:text-[1.2rem]">
                            <span>MYSQL</span>
                            <span>Mongo DB</span>
                        </div>
                    </li>
                </ul>
                <div className="absolute bottom-[-4%] right-[-6%] md:bottom-[-30%] md:right-[-16%]">
                    <Image className="md:hidden"
                        src={Astronaut_notbook_mobile}
                        alt={'Astronaut with notbook in version mobile'}
                        width={200}
                        height={200}

                    />
                     <Image className="hidden md:block"
                        src={Astronaut_notbook}
                        alt={'Astronaut with notbook'}
                        width={400}
                        height={400}
                    />
                </div>


            </div>

        </section>
    );
}