import React from 'react';
import { motion } from 'framer-motion';
import {
  SiReact, SiTypescript, SiJavascript, SiHtml5, SiCss,
  SiNodedotjs, SiExpress, SiPython, SiFastapi, SiPostman, SiGit, SiGithub,
} from 'react-icons/si';
import { FaShareAlt, FaMicrosoft, FaDatabase, FaBrain, FaCloud, FaLock, FaRobot } from 'react-icons/fa';

const categories = [
  {
    label: 'Frontend',
    color: 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-700',
    accent: 'text-indigo-600 dark:text-indigo-400',
    skills: [
      { name: 'React', icon: <SiReact /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'TypeScript', icon: <SiTypescript /> },
      { name: 'HTML5', icon: <SiHtml5 /> },
      { name: 'CSS3', icon: <SiCss /> },
      { name: 'SPFx', icon: <FaShareAlt /> },
    ],
  },
  {
    label: 'Backend & APIs',
    color: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700',
    accent: 'text-emerald-600 dark:text-emerald-400',
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs /> },
      { name: 'Express.js', icon: <SiExpress /> },
      { name: 'Python', icon: <SiPython /> },
      { name: 'FastAPI', icon: <SiFastapi /> },
      { name: 'REST APIs', icon: <FaDatabase /> },
    ],
  },
  {
    label: 'Microsoft 365',
    color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700',
    accent: 'text-blue-600 dark:text-blue-400',
    skills: [
      { name: 'SharePoint Online', icon: <FaShareAlt /> },
      { name: 'Teams Toolkit', icon: <FaMicrosoft /> },
      { name: 'Microsoft Graph API', icon: <FaMicrosoft /> },
      { name: 'SharePoint REST API', icon: <FaMicrosoft /> },
      { name: 'Lists, Libraries & Permissions', icon: <FaMicrosoft /> },
      { name: 'App Registrations', icon: <FaMicrosoft /> },
    ],
  },
  {
    label: 'AI & Azure',
    color: 'bg-cyan-50 dark:bg-cyan-900/20 border-cyan-200 dark:border-cyan-700',
    accent: 'text-cyan-600 dark:text-cyan-400',
    skills: [
      { name: 'Azure OpenAI', icon: <FaCloud /> },
      { name: 'AI Agents', icon: <FaRobot /> },
      { name: 'RAG', icon: <FaBrain /> },
      { name: 'Function/Tool Calling', icon: <FaRobot /> },
      { name: 'AI Document Intelligence', icon: <FaBrain /> },
      { name: 'App Services & Functions', icon: <FaCloud /> },
      { name: 'Blob Storage', icon: <FaCloud /> },
      { name: 'Key Vault', icon: <FaLock /> },
      { name: 'Managed Identity', icon: <FaLock /> },
    ],
  },
  {
    label: 'Database',
    color: 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-700',
    accent: 'text-orange-600 dark:text-orange-400',
    skills: [
      { name: 'SQL Server', icon: <FaDatabase /> },
      { name: 'Azure SQL', icon: <FaDatabase /> },
      { name: 'Stored Procedures', icon: <FaDatabase /> },
    ],
  },
  {
    label: 'Security & Tools',
    color: 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-700',
    accent: 'text-rose-600 dark:text-rose-400',
    skills: [
      { name: 'OAuth 2.0', icon: <FaLock /> },
      { name: 'JWT', icon: <FaLock /> },
      { name: 'Microsoft Entra ID', icon: <FaMicrosoft /> },
      { name: 'Google reCAPTCHA', icon: <FaLock /> },
      { name: 'Git', icon: <SiGit /> },
      { name: 'GitHub', icon: <SiGithub /> },
      { name: 'Azure DevOps', icon: <FaCloud /> },
      { name: 'Postman', icon: <SiPostman /> },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-slate-50 dark:bg-slate-800 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-indigo-600 dark:text-cyan-400 mb-2">
            Tech Stack
          </p>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
            Skills &amp; Technologies
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {categories.map(({ label, color, accent, skills }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`rounded-2xl border p-6 ${color}`}
            >
              <h3 className={`font-bold text-base mb-4 ${accent}`}>{label}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map(({ name, icon }) => (
                  <span
                    key={name}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-600"
                  >
                    <span className={`text-base ${accent}`}>{icon}</span>
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
