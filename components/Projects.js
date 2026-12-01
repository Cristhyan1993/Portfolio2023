import React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';

const Projects = () => {

  const projects = [
    {
      title: "Seen It",
      description: "A full stack app where users can share, rate and review movies.",
      technologies: "JavaScript, CSS, Angular, TMDB API, Material UI",
      image: "/seenIt.png",
      url: "https://main.d1lodbms672x7t.amplifyapp.com/",
      githubUrl: "https://github.com/TheKingSnoop/imdb-project-ui",
    },
    {
      title: "my-GMZ",
      description: "A video games blog",
      technologies: "JavaScript, CSS, React, RAWG API, Material UI, Redux",
      image: "/myGMZ.png",
      url: "https://crisgameblog.netlify.app/",
      githubUrl: "https://github.com/Cristhyan1993/game_blog",
    },
    {
      title: "Invoice Generator",
      description: "A tool to generate invoices quickly and efficiently.",
      technologies: "TypeScript, Angular, Express, Node.js, MongoDB, SurveyJS, AWS",
      image: "/invoiceGenerator.png",
      url: "https://project-a-test.onrender.com/",
      githubUrl: "https://github.com/TheKingSnoop/project-a",
    },
  ]

  const [expanded, setExpanded] = useState({
    project1: 'panel1',
    project2: 'panel3',
    project3: 'panel5',
  });

  const handleAccordionChange = (section, panel) => (_event, isExpanded) => {
    setExpanded((current) => ({
      ...current,
      [section]: isExpanded ? panel : false,
    }));
  };

  const cardClasses = "p-3 text-center rounded shadow-xl bg-cover bg-center relative";
  const cardTitle = "mb-2 text-lg relative z-10"
  const cardOverlay = "absolute inset-0 opacity-80 rounded";

  return (
    <div id="projects" className="w-full my-[200px]">
      <div className="max-w-[1080px] mx-auto flex flex-col gap-8 translate-y-20">
        <h2 className="text-primaryLight uppercase tracking-widest text-center">
          Featured Projects
        </h2>
        {/* Project 1 */}
        <div className="flex items-center gap-4 md:flex-row flex-col p-4">
          <Link href={projects[0].url} target="_blank" className="relative h-56 w-full flex-none overflow-hidden drop-shadow-lg bg-primary cursor-pointer rounded border-2 border-red-800 md:h-96 md:w-auto md:flex-1">
            <Image src={projects[0].image} alt="Project 1" fill className="object-stretch" />
          </Link>
          <div className={`${cardClasses} bg-[url(/boliviaPhoto5.jpg)] h-96 w-80 flex-3 text-center`}>
            <div className={`${cardOverlay} bg-red-800`}></div>
            <h3 className={`${cardTitle} text-red-400`}>{projects[0].title}</h3>
            <Accordion expanded={expanded.project1 === 'panel1'} onChange={handleAccordionChange('project1', 'panel1')}>
              <AccordionSummary
                sx={{ bgcolor: "darkred" }}
                expandIcon={<ExpandMoreIcon sx={{ color: "red" }}/>}
                aria-controls="panel1-content"
                id="panel1-header"
              >
                <h6 className='text-red-400'>What is it?</h6>
              </AccordionSummary>
              <AccordionDetails sx={{ bgcolor: "darkred" }}>
                <p className='text-red-400 text-sm'>{projects[0].description}</p>
              </AccordionDetails>
            </Accordion>
            <Accordion expanded={expanded.project1 === 'panel2'} onChange={handleAccordionChange('project1', 'panel2')}>
              <AccordionSummary
                sx={{ bgcolor: "darkred" }}
                expandIcon={<ExpandMoreIcon sx={{ color: "red" }}/>}
                aria-controls="panel2-content"
                id="panel2-header"
              >
                <h6 className='text-red-400'>How was it built?</h6>
              </AccordionSummary>
              <AccordionDetails sx={{ bgcolor: "darkred" }}>
                <p className='text-red-400 text-sm'>{projects[0].technologies}</p>
              </AccordionDetails>
            </Accordion>
            <div className="flex justify-center m-8 gap-8 relative z-10 text-red-400">
              <div className="text-center cursor-pointer">
              <Link href={projects[0].githubUrl} target="_blank" className="text-center cursor-pointer">
                <GitHubIcon className=" text-2xl " />
                <p className="text-xs">View Code</p>
              </Link>
              </div>
              <div className="text-center cursor-pointer">
              <Link href={projects[0].url} target="_blank" className="text-center cursor-pointer">
                <LaunchIcon className=" text-2xl" />
                <p className="text-xs">View Live</p>
              </Link>
              </div>
            </div>
          </div>
        </div>
        {/* Project 2 */}
        <div className="flex items-center gap-4 md:flex-row flex-col-reverse p-4">
          <div className={`${cardClasses} bg-[url(/boliviaPhoto6.jpg)] h-96 w-80 flex-3 text-center`}>
            <div className={`${cardOverlay} bg-secondaryDark`}></div>
            <h3 className={`${cardTitle} text-secondaryLight`}>{projects[1].title}</h3>
            <Accordion expanded={expanded.project2 === 'panel3'} onChange={handleAccordionChange('project2', 'panel3')}>
              <AccordionSummary
                sx={{ bgcolor: "var(--secondaryDark)" }}
                expandIcon={<ExpandMoreIcon sx={{ color: "var(--secondaryLight)" }}/>}
                aria-controls="panel3-content"
                id="panel3-header"
              >
                <h6 className='text-secondaryLight'>What is it?</h6>
              </AccordionSummary>
              <AccordionDetails sx={{ bgcolor: "var(--secondaryDark)" }}>
                <p className='text-secondaryLight text-sm'>{projects[1].description}</p>
              </AccordionDetails>
            </Accordion>
            <Accordion expanded={expanded.project2 === 'panel4'} onChange={handleAccordionChange('project2', 'panel4')}>
              <AccordionSummary
                sx={{ bgcolor: "var(--secondaryDark)" }}
                expandIcon={<ExpandMoreIcon sx={{ color: "var(--secondaryLight)" }}/>}
                aria-controls="panel4-content"
                id="panel4-header"
              >
                <h6 className='text-secondaryLight'>How was it built?</h6>
              </AccordionSummary>
              <AccordionDetails sx={{ bgcolor: "var(--secondaryDark)" }}>
                <p className='text-secondaryLight text-sm'>{projects[1].technologies}</p>
              </AccordionDetails>
            </Accordion>
            <div className="flex justify-center m-8 gap-8 relative z-10 text-secondaryLight">
              <div className="text-center cursor-pointer">
              <Link href={projects[1].githubUrl} target="_blank" className="text-center cursor-pointer ">
                <GitHubIcon className=" text-2xl " />
                <p className="text-xs">View Code</p>
              </Link>
              </div>
              <div className="text-center cursor-pointer">
              <Link href={projects[1].url} target="_blank" className="text-center cursor-pointer">
                <LaunchIcon className=" text-2xl" />
                <p className="text-xs">View Live</p>
              </Link>
              </div>
            </div>
          </div>
          <Link href={projects[1].url} target="_blank" className="relative h-56 w-full flex-none overflow-hidden drop-shadow-lg bg-primary cursor-pointer rounded border-2 border-secondaryDark md:h-96 md:w-auto md:flex-1">
          <Image src={projects[1].image} alt="Project 2" fill className="object-stretch" />
          </Link>
        </div>
        {/* Project 3 */}
        <div className="flex items-center gap-4 md:flex-row flex-col p-4">
          <Link href={projects[2].url} target="_blank" className="relative h-56 w-full flex-none overflow-hidden drop-shadow-lg bg-primary cursor-pointer rounded border-2 border-primaryDark md:h-96 md:w-auto md:flex-1">
          <Image src={projects[2].image} alt="Project 3" fill className="object-stretch" />
          </Link>
          <div className={`${cardClasses} bg-[url(/boliviaPhoto7.jpg)] h-96 w-80 flex-3 text-center`}>
            <div className={`${cardOverlay} bg-primaryDark`}></div>
            <h3 className={`${cardTitle} text-primaryLight`}>{projects[2].title}</h3>
            <Accordion expanded={expanded.project3 === 'panel5'} onChange={handleAccordionChange('project3', 'panel5')}>
              <AccordionSummary
                sx={{ bgcolor: "var(--primaryDark)" }}
                expandIcon={<ExpandMoreIcon sx={{ color: "var(--primaryLight)" }}/>}
                aria-controls="panel5-content"
                id="panel5-header"
              >
                <h6 className='text-primaryLight'>What is it?</h6>
              </AccordionSummary>
              <AccordionDetails sx={{ bgcolor: "var(--primaryDark)" }}>
                <p className='text-primaryLight text-sm'>{projects[2].description}</p>
              </AccordionDetails>
            </Accordion>
            <Accordion expanded={expanded.project3 === 'panel6'} onChange={handleAccordionChange('project3', 'panel6')}>
              <AccordionSummary
                sx={{ bgcolor: "var(--primaryDark)" }}
                expandIcon={<ExpandMoreIcon sx={{ color: "var(--primaryLight)" }}/>}
                aria-controls="panel6-content"
                id="panel6-header"
              >
                <h6 className='text-primaryLight'>How was it built?</h6>
              </AccordionSummary>
              <AccordionDetails sx={{ bgcolor: "var(--primaryDark)" }}>
                <p className='text-primaryLight text-sm'>{projects[2].technologies}</p>
              </AccordionDetails>
            </Accordion>
            <div className="flex justify-center m-8 gap-8 relative z-10 text-primaryLight">
              <div className="text-center cursor-pointer">
              <Link href={projects[2].githubUrl} target="_blank" className="text-center cursor-pointer">
                <GitHubIcon className=" text-2xl " />
                <p className="text-xs">View Code</p>
              </Link>
              </div>
              <div className="text-center cursor-pointer">
              <Link href={projects[2].url} target="_blank" className="text-center cursor-pointer">
                <LaunchIcon className=" text-2xl" />
                <p className="text-xs">View Live</p>
              </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  );
};

export default Projects;
