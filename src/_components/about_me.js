
'use client'

import Image from 'next/image';
import Astronaut from '../../public/assets/img/astronaut_v.svg';
import PhotoFam from '../../public/assets/img/family_photo.jpg';

export default function AboutMe(){
    const dataAtual = new Date();
    const idade = dataAtual.getFullYear() - 1997
   

    return(
        <section className = "aboutMe md:p-[40px]">
            <h1 className="font-bold text-center text-[1.6rem] my-5 md:text-[2rem] md:mt-[3%]">Sobre Mim</h1>
            <div className="md:w-[80%] md:m-auto md:flex md:justify-center md:gap-0">
                <div className="hidden md:w-[50%] md:block">
                    <div className="w-full flex justify-end pr-3">
                        <Image className="rounded-2xl"
                            src={PhotoFam}
                            alt="Minha Familia"
                            width={300}
                            height={450}
                        />
                    </div>  
                </div>
                <div className="w-[90%] md:w-[60%] m-auto text-justify text-[1.1rem] md:relative">
                    <p>
                        &nbsp;Olá, meu nome é Jonas Santos tenho {idade} anos e sou do interior de São Paulo.
                    </p>
                    <p>
                        &nbsp;Sou desenvoldedor Web e Mobile, estudante de Ciência da Computação e apaixonado por tecnologia e por aprender coisas novas, gosto de estar envolvido no desenvolvimento de aplicações desde a prototipação até a implementação.
                    </p>
                    <p>
                        &nbsp;Possuo conhecimento no desenvolvimento e prototipação de Landing Pages, E-commerces, Aplicativos e Programas.
                    </p>
                    <Image className="m-auto md:float-end md:absolute md:right-0 "
                        src={Astronaut}
                        alt={'Astronaut hearing music'}
                        width={200}
                        height={200} 
                    />
                </div>
            </div>
            

        </section>
    )
}