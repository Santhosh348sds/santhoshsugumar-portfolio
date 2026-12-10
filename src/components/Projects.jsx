import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiCode, HiStar } from 'react-icons/hi';

const projects = [
  {
    title: 'People – Employee Management Platform',
    featured: true,
    description:
      'Independently developed Recruitment, Attendance and Asset Management modules, and contributed to BGV, onboarding and offboarding. Built frontend and backend components with Azure SQL integration, and an external React candidate portal. Integrated Azure OpenAI and Document Intelligence for resume parsing, candidate/JD review and interview analysis, plus a Teams attendance agent.',
    highlights: [
      'Recruitment, Attendance & Asset Management modules',
      'AI resume parsing & interview analysis via Azure OpenAI and Document Intelligence',
      'Teams attendance agent',
      'External React candidate portal, Azure SQL, Blob Storage & Key Vault',
    ],
    tech: ['React', 'Node.js', 'Azure SQL', 'Azure OpenAI', 'Document Intelligence', 'App Services', 'Blob Storage', 'Key Vault'],
    color: 'from-cyan-500 to-indigo-600',
    github: 'https://github.com/Santhosh348sds',
  },
  {
    title: 'CRM – Customer & Project Management',
    featured: false,
    description:
      'Independently developed and maintained a full-stack application using Teams Toolkit, React, Node.js and SQL. Implemented customer and project records, budgets, allocated hours, tickets, employee task tracking, JWT authentication, APIs, and dashboards for project cost and resource utilization.',
    highlights: [
      'Customer & project records with budgets and allocated hours',
      'Ticketing and employee task tracking',
      'JWT authentication & secure REST APIs',
      'Dashboards for project cost and resource utilization',
    ],
    tech: ['Teams Toolkit', 'React', 'Node.js', 'SQL', 'JWT'],
    color: 'from-indigo-500 to-violet-600',
    github: 'https://github.com/Santhosh348sds',
  },
  {
    title: 'SharePoint Solutions',
    featured: false,
    description:
      'Developed approval management, document management, car reservation and department-specific apps using SPFx for approximately 4 customer applications. Handled SharePoint Lists/Libraries, permissions, REST API integrations and deployment; connected Node.js backends and Azure SQL for larger applications.',
    highlights: [
      'Approval management & document management apps',
      'Car reservation and department-specific solutions',
      'SharePoint Lists/Libraries, permissions & REST API integrations',
      'Node.js backends and Azure SQL for larger applications',
    ],
    tech: ['SPFx', 'React', 'TypeScript', 'SharePoint Online', 'Node.js', 'Azure SQL'],
    color: 'from-violet-500 to-pink-600',
    github: 'https://github.com/Santhosh348sds',
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="projects" className="py-24 bg-white dark:bg-slate-900 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-indigo-600 dark:text-cyan-400 mb-2">
            Portfolio
          </p>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Projects</h2>
        </motion.div>

        <div className="flex flex-col gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`relative rounded-2xl border overflow-hidden transition-all duration-300 ${
                hovered === i ? 'shadow-2xl -translate-y-1' : 'shadow-md'
              } border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800`}
            >
              {/* Gradient accent bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${project.color}`} />

              <div className="p-7 md:p-8">
                {/* Title row */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
                    {project.featured && (
                      <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-400">
                        <HiStar size={12} /> Flagship
                      </span>
                    )}
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-cyan-400 hover:underline whitespace-nowrap"
                  >
                    <HiCode size={16} /> View Code
                  </a>
                </div>

                {/* Description */}
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="grid sm:grid-cols-2 gap-1.5 mb-6">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
