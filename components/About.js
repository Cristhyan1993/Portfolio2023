import React from 'react';
import Link from 'next/link';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { FaGraduationCap } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { IoMdBriefcase } from "react-icons/io";

const About = () => {
  return (
    <div id='about' className='w-full my-[200px]'>
      <div className='max-w-[1080px] mx-auto flex flex-col gap-8 translate-y-20'>
        <h2 className='text-primaryLight uppercase tracking-widest text-center'>About</h2>
        <VerticalTimeline className='text-primaryLight'>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2013 - 2016"
            iconStyle={{ background: 'var(--primaryLight)', color: 'var(--secondaryLight)' }}
            icon={<FaGraduationCap />}
          >
            <div className='text-primaryDark'>
              <h3 className="vertical-timeline-element-title">Graduated from Loughborough University</h3>
              <p>
                Obtained a degree in Civil Engineering.
              </p>
            </div>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2022 - 2023"
            iconStyle={{ background: 'var(--primaryDark)', color: 'var(--secondaryLight)' }}
            icon={<FaGraduationCap />}
          >
            <div className='text-primaryDark'>
              <h3 className="vertical-timeline-element-title">School of Code</h3>             
                  <p>
                    Completed an intensive full-stack web development bootcamp.<br />
                  </p>
            </div>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2023 - 2024"
            iconStyle={{ background: 'var(--primaryLight)', color: 'var(--secondaryLight)' }}
            icon={<FaGraduationCap />}
          >
            <div className='text-primaryDark'>
              <h3 className="vertical-timeline-element-title">Codecademy</h3>
              <p>
                Continued to expand my knowledge of technologies and improve my coding skills.<br />
              </p>
            </div>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2026 - Present"
            iconStyle={{ background: 'var(--primaryDark)', color: 'var(--secondaryLight)' }}
            icon={<IoMdBriefcase />}
          >
          <div className='text-primaryDark'>
              <h3 className="vertical-timeline-element-title">Scale Factory</h3>
              <p>
Certified AWS Solutions Architect. Cloud Practitioner, AI Practitioner.
              </p>
            </div>
            </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
};

export default About;
