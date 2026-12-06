import { FaAws, FaBootstrap, FaDocker, FaGithub, FaHtml5, FaLinux, FaPhp, FaPython, FaReact } from "react-icons/fa";
import { FaAngular, FaNodeJs } from "react-icons/fa6";
import { IoLogoCss3, IoLogoJavascript } from "react-icons/io5";
import { DiMysql, DiPostgresql } from "react-icons/di";
import { SiAnsible, SiDjango, SiGooglecloud, SiNextdotjs, SiTailwindcss, SiTerraform, SiTypescript } from "react-icons/si";
import { TbBrandMongodb } from "react-icons/tb";
import { VscAzureDevops } from "react-icons/vsc";

export const skillGroups = [
  {
    title: "Front-End",
    skills: [
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: IoLogoCss3 },
      { name: "JavaScript", icon: IoLogoJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "React", icon: FaReact },
      { name: "Angular", icon: FaAngular },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Bootstrap", icon: FaBootstrap },
    ],
  },
  {
    title: "Back-End",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "PHP", icon: FaPhp },
      { name: "Python", icon: FaPython },
      { name: "Django", icon: SiDjango },
      { name: "MySQL", icon: DiMysql },
      { name: "PostgreSQL", icon: DiPostgresql },
      { name: "MongoDB", icon: TbBrandMongodb },
    ],
  },
  {
    title: "DevOps e Cloud",
    skills: [
      { name: "Docker", icon: FaDocker },
      { name: "Ansible", icon: SiAnsible },
      { name: "Terraform", icon: SiTerraform },
      { name: "GitHub", icon: FaGithub },
      { name: "Linux", icon: FaLinux },
      { name: "Azure DevOps", icon: VscAzureDevops },
      { name: "Google Cloud", icon: SiGooglecloud },
      { name: "AWS", icon: FaAws },
    ],
  },
];
