import React from "react";
import Image from "next/image";
import CodeIcon from '@mui/icons-material/Code';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import HandymanIcon from '@mui/icons-material/Handyman';
import StorageIcon from '@mui/icons-material/Storage';

const Skills = () => {
  const skillsImage = [
    {
      name: "Node",
      src: "/node.png"
    },
    {
      name: "Material UI",
      src: "/materialui.png",
    },
    {
      name: "Mongo DB",
      src: "/mongo.png",
    },
    {
      name: "AWS Services",
      src: "/aws.png",
    },
    {
      name: "Angular",
      src: "/angular.png",
    },
    {
      name: "JavaScript",
      src: "/javascript.png",
    },
    {
      name: "Java",
      src: "/java.png"
    },
    {
      name: "Next JS",
      src: "/nextjs.png",
    },
    {
      name: "Github",
      src: "/github.png",
    },
    {
      name: "HTML",
      src: "/html.png",
    },
    {
      name: "CSS",
      src: "/css.png",
    },
    {
      name: "React",
      src: "/react.png",
    },
    {
      name: "Tailwind",
      src: "/tailwind.png",
    },
    {
      name: "Figma",
      src: "/figma.png",
    },
    {
      name: "Trello",
      src: "/trello.png",
    }
  ];

  const awsCerts = [
    {
      name: "Solutions Architect",
      src: "/solutionsArchitect.png"
    },
    { 
      name: "Cloud Practitioner",
      src: "/cloudPractitioner.png"
    },
    { 
      name: "AI Practitioner",
      src: "/aiPractitioner.png"
    }
  ]

  const cardClasses = "p-3 text-center rounded shadow-xl bg-cover bg-center relative";
  const cardTitle = "mb-2 text-lg relative z-10"
  const cardOverlay = "absolute inset-0 opacity-80 rounded";

  return (
    <div id="skills" className="w-full my-[200px]">
      <div className="max-w-[1080px] mx-auto flex flex-col gap-8 translate-y-20">
        <h2 className='text-primaryLight uppercase tracking-widest text-center'>
          Skills/Tech stack
        </h2>
        <div className="grid grid-cols-1 gap-4 p-2 md:grid-cols-4 md:p-0">
          <div className={`${cardClasses} bg-[url(/boliviaPhoto1.jpg)]`}>
          <div className={`${cardOverlay} bg-red-800`}></div>
            <h3 className={`${cardTitle} text-red-400`}>Languages <span><CodeIcon className="text-red-400 mx-auto" /></span></h3>
            <ul className="text-red-400 relative z-10 text-sm">
              <li>JavaScript</li>
              <li>TypeScript</li>
              <li>Java</li>
              <li>SQL</li>
            </ul>
          </div>
          <div className={`${cardClasses} bg-[url(/boliviaPhoto4.jpg)]`}>
          <div className={`${cardOverlay} bg-secondaryDark`}></div>
            <h3 className={`${cardTitle} text-secondaryLight`}>Frameworks & Libraries <span><IntegrationInstructionsIcon className="text-secondaryLight mx-auto" /></span></h3>
            <ul className="text-secondaryLight relative z-10 text-sm">
              <li>React</li>
              <li>Next.js</li>
              <li>Angular</li>
              <li>Material UI</li>
              <li>Tailwind CSS</li>
              <li>Express.js</li>
              <li>Node.js</li>
            </ul>
          </div>
          <div className={`${cardClasses} bg-[url(/boliviaPhoto3.jpg)]`}>
          <div className={`${cardOverlay} bg-secondaryDark`}></div>
            <h3 className={`${cardTitle} text-secondaryLight`}>Databases <span><StorageIcon className="text-secondaryLight mx-auto" /></span></h3>
            <ul className="text-secondaryLight relative z-10 text-sm">
              <li>MongoDB</li>
              <li>MySQL</li>
              <li>PostgreSQL</li>
            </ul>
          </div>
          <div className={`${cardClasses} bg-[url(/boliviaPhoto2.jpg)]`}>
          <div className={`${cardOverlay} bg-primaryDark`}></div>
            <h3 className={`${cardTitle} text-primaryLight`}>Tools & Platforms <span><HandymanIcon className="text-primaryLight mx-auto" /></span></h3>
            <ul className="text-primaryLight relative z-10 text-sm">
              <li>GitHub</li>
              <li>AWS Services</li>
              <li>Figma</li>
              <li>Trello</li>
              <li>Docker</li>
              <li>Postman</li>
            </ul>
          </div>
        </div>
        <div className='overflow-hidden flex shadow-xl rounded'>
          <div className='flex animate-infinite-scroll'>
            {[...skillsImage, ...skillsImage].map((skill, index) => {
              return (
                <div className="shadow-lg flex flex-col w-[70px] h-auto p-2 gap-2 bg-red-800 flex-shrink-0" key={index}>
                  <Image
                    src={skill.src}
                    width="50"
                    height="50"
                    alt="skills"
                    className="w-auto p-2"
                  />
                  <div className="flex flex-col items-center text-center text-xs text-secondary">
                    <h3>{skill.name}</h3>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 justify-items-center">
          {awsCerts.map(cert => {
            return (
                <Image
                  key={cert.name}
                  src={cert.src}
                  width="150"
                  height="150"
                  alt={cert.name}
                />
            )
          })}
        </div>
      </div>
    </div>
  );
};

export default Skills;



