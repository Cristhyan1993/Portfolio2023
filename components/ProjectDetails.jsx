import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import DoneIcon from '@mui/icons-material/Done';

const ProjectDetails = ({ project }) => {
    return (
        <div className='w-full max-w-[1080px] mx-auto text-secondaryLight h-full flex flex-col p-5 gap-8 py-10 md:py-24'>
            <h1 className=' text-[4rem] md:text-[8rem] text-secondary leading-[6rem]'>
                {project.title}
            </h1>
            <h2>{project.subHeading}</h2>
            <div className='flex gap-10 flex-col md:flex-row'>
                <div className='flex flex-col flex-[3]'>
                    <h2>Info</h2>
                    <Accordion defaultExpanded >
                        <AccordionSummary
                            sx={{ bgcolor: "green" }}
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel1-content"
                            id="panel1-header"
                        >
                            <h6 className='text-secondary'>What is it?</h6>
                        </AccordionSummary>
                        <AccordionDetails sx={{ bgcolor: "green" }}>
                            <p className='text-secondaryLight'>{project.details.whatIsIt}</p>
                        </AccordionDetails>
                    </Accordion>
                    <Accordion>
                        <AccordionSummary
                            sx={{ bgcolor: "green" }}
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel2-content"
                            id="panel2-header"
                        >
                            <h5 className='text-secondary' component="span">Why did I create this?</h5>
                        </AccordionSummary>
                        <AccordionDetails sx={{ bgcolor: "green" }}>
                            <p className='text-secondaryLight'>{project.details.whyDidICreateThis}</p>
                        </AccordionDetails>
                    </Accordion>
                    <Accordion>
                        <AccordionSummary
                            sx={{ bgcolor: "green" }}
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel3-content"
                            id="panel3-header"
                        >
                            <h6 className='text-secondary' component="span">What did I learn?</h6>
                        </AccordionSummary>
                        <AccordionDetails sx={{ bgcolor: "green" }}>
                            <p className='text-secondaryLight'>
                                {project.details.whatDidILearn}
                            </p>
                        </AccordionDetails>
                    </Accordion>
                </div>
                <div className='flex flex-col flex-[2] '>
                    <h2>Technologies</h2>
                    <TableContainer component={Paper} sx={{ minWidth: 200, }}>
                        <Table sx={{ bgcolor: "#17690B" }} aria-label="simple table">
                            <TableHead>
                                <TableRow>
                                    <TableCell><h6 className='text-secondary'>Technology</h6></TableCell>
                                    <TableCell align="right"><h6 className='text-secondary'>Used</h6></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {project.technologies.map((row) => (
                                    <TableRow
                                        key={row.name}
                                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                    >
                                        <TableCell component="th" scope="row">
                                            <p className='text-secondaryLight'>{row}</p>
                                        </TableCell>
                                        <TableCell align="right"><DoneIcon /></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
            <div className='flex gap-10 flex-col-reverse md:flex-row'>            
            <Image className="flex flex-[3] w-[100%]" src={project.image} width={350} height={350} alt={project.title}/>
                <div className='flex gap-5 flex-col flex-[2]'>
                <h2>Try it out</h2>
                    {project.details.logIn ?
                        <div>
                            <p>Username: {project.details.logIn.username}</p>
                            <p>Password: {project.details.logIn.password}</p>
                            <p className='text-primaryLight'>{project.details.logIn.note}</p>
                        </div> : ""}
                        <div className='flex gap-5'>
                    <Link href={project.links.url} target="_blank" >
                        <button className='p-4 bg-secondary text-primary tracking-widest w-[150px] hover:scale-110 ease-in duration-300'>DEMO</button>
                    </Link>
                    <Link href={project.links.github} target='_blank'>
                        <button className='p-4 bg-primaryDark tracking-widest w-[150px] hover:scale-110 ease-in duration-300'>CODE</button>
                    </Link>
                    </div>
                </div>
            </div>



        </div>
    )
}

export default ProjectDetails