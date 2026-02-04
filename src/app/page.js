'use client'
import Header  from '../_components/header';
import AboutMe from '../_components/about_me';
import Skills from '../_components/skills';
import BtnWatsapp from '../_components/btnWatsapp';
import Blog from '../_components/blog';
import Projects from '../_components/projects';
import Footer from '../_components/footer';
import ThemeToggle from '../_components/themeToggle';

export default function Home() {

  return (
    <div className="text-[#272626] dark:bg-[#353333] dark:text-[#FFFEFE] transition-all duration-400"> 
      <ThemeToggle/>
      <BtnWatsapp/>
      <Header/>
      <AboutMe/>
      <Skills/>
      <Projects/>
      <Blog/>
      <Footer/>
    </div>
  );
}
