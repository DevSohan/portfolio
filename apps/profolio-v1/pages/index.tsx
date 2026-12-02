import { Inter } from "next/font/google";
import Skills from "@portfolio/profolio-v1-style/Skills";
import CandlestickChart from "@portfolio/profolio-v1-style/TestSkills";
import { useState } from "react";
import * as d3 from "d3"
import { TestSkills2 } from "@portfolio/profolio-v1-style/TestSkills2";
import SkillSet from "@portfolio/profolio-v1-style/SkillSet";
import Navbar from "@portfolio/profolio-v1-style/Navbar";
import MobileNavbar from "@portfolio/profolio-v1-style/MobileNavbar";
import HeroSection from "@portfolio/profolio-v1-style/HeroSection";
import AboutMe from "@portfolio/profolio-v1-style/AboutMe";
import Timeline from "@portfolio/profolio-v1-style/Timeline";
import SkillsGeo from "@portfolio/profolio-v1-style/SkillsGeo";
import Experience from "@portfolio/profolio-v1-style/Experience";
import ContactMe from "@portfolio/profolio-v1-style/ContactMe";
import Earth from "@portfolio/profolio-v1-style/3DEarth/Earth";
import CertificateFilterBar from "@portfolio/profolio-v1-style/CertificateFilterBar";
import Certificates from "@portfolio/profolio-v1-style/Certificates";


const inter = Inter({ subsets: ["latin"] });

  

export default function Home() {
	const [nav, setNav] = useState(false)
	const openNav = ()=> setNav(true)
	const closeNav = ()=> setNav(false)
return (
	<>
		<MobileNavbar nav={nav} closeNav={closeNav} />
		<Navbar openNav={openNav} />
		<HeroSection />
		<div className="relative z-30">
			{/* <Earth /> */}
			<AboutMe />
			<Timeline />
			<SkillsGeo />
			<Experience />
			<Certificates />
			<ContactMe />
		</div>
		{/* <Skills />
		<SkillSet /> */}
	</>

);
}

