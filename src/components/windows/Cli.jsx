import React from 'react'
import MacWindow from './MacWindow'
import './cli.scss'
import Terminal from 'react-console-emulator'

const NBSP = '\u00A0'

// Make blank lines actually take up space
const padBlanks = (text) =>
  text
    .split('\n')
    .map((line) => (line === '' ? NBSP : line))
    .join('\n')

const WELCOME = padBlanks(
  [
    'Welcome to My Portfolio CLI',
    '',
    'Type `help` to list available commands.',
    'Try: about | projects | skills | socials',
  ].join('\n')
)

// Pads blank lines and adds one visible blank line after every command's output
const withSpacing = (commands) =>
  Object.fromEntries(
    Object.entries(commands).map(([name, cmd]) => [
      name,
      {
        ...cmd,
        fn: (...args) => {
          const out = cmd.fn(...args)
          return out ? `${padBlanks(out)}\n${NBSP}` : out
        },
      },
    ])
  )

const Cli = ({ windowName }) => {
  const terminal = React.useRef()

  const RAW_COMMANDS = {
    help: {
      description: 'List available commands.',
      usage: 'help',
      fn: () =>
        [
          'Available commands:',
          '',
          'about        — Quick intro',
          'skills       — Tech stack',
          'projects     — Featured projects',
          'experience   — Work experience',
          'education    — Education background',
          'socials      — Social links',
          'resume       — Resume info',
          'email        — Contact email',
          'whoami       — Current user',
          'date         — Current date/time',
          'clear        — Clear the terminal',
          'echo <text>  — Print text',
          '',
          'Tip: Commands are case-sensitive.',
        ].join('\n'),
    },

    about: {
      description: 'Quick intro about me.',
      usage: 'about',
      fn: () =>
        [
          'Hi, I’m Harsh Dalal 👋',
          '',
          'CS undergrad at IIT Ropar and backend-focused full-stack',
          'developer. I build APIs, data pipelines and multi-tenant',
          'systems, and I like making them usable end to end.',
          '',
          'Currently interning at Aircontact Systems, working on an',
          'algorithmic trading platform and a hospital management system.',
          '',
          'This portfolio is built like an OS — try opening apps!',
        ].join('\n'),
    },

    skills: {
      description: 'List my skills and tools.',
      usage: 'skills',
      fn: () =>
        [
          'Tech Stack:',
          '',
          'Languages:',
          '- C, C++',
          '- Python',
          '- JavaScript',
          '',
          'Backend:',
          '- Node.js, Express',
          '- Flask, FastAPI',
          '- REST APIs, Microservices',
          '- Authentication, RBAC',
          '',
          'Frontend:',
          '- React, Next.js',
          '- Tailwind CSS',
          '',
          'Databases:',
          '- PostgreSQL, MongoDB, CouchDB',
          '- Indexing, Query Optimization',
          '',
          'DevOps & Tools:',
          '- Docker, AWS',
          '- Git, Linux, CI/CD',
          '',
          'Concepts:',
          '- Data Structures & Algorithms',
          '- OOP, System Design Basics',
          '- Distributed Systems',
        ].join('\n'),
    },

    projects: {
      description: 'Show featured projects.',
      usage: 'projects',
      fn: () =>
        [
          'Featured Projects:',
          '',
          '1. Multi-Tenant Hospital Management System',
          '   - FastAPI, Flask, PostgreSQL, Docker',
          '   - Auth + RBAC, tenant-level data isolation',
          '   - Razorpay billing and Odoo integration',
          '',
          '2. Static Analysis & Compiler Optimization Tool',
          '   - Python, pycparser, Graphviz',
          '   - CFGs, Reaching Definitions, Live Variable Analysis',
          '   - Constant folding/propagation, dead code elimination',
          '',
          '3. Full-Stack Diary Application',
          '   - Node.js, Express, MongoDB, React',
          '   - Authenticated CRUD with RBAC',
          '   - Indexed date-based retrieval, MVC structure',
        ].join('\n'),
    },

    experience: {
      description: 'Work experience summary.',
      usage: 'experience',
      fn: () =>
        [
          'Experience:',
          '',
          '- Software Engineering Intern, Aircontact Systems',
          '  Jan 2025 - Present',
          '  Backend for a cloud-native algorithmic trading platform',
          '  (FastAPI, Flask): REST APIs, RBAC, async task processing,',
          '  near real-time trade execution and market data pipelines.',
          '  Also building a multi-tenant hospital management system',
          '  with Razorpay and Odoo integration.',
          '',
          '- Coordinator, Software Community, IIT Ropar',
          '  Ran workshops and coding sessions for 200+ students on',
          '  DSA and web dev. Mentored junior developers.',
          '',
          '- Web Developer, Kshitij Literary Magazine',
          '  Built and maintained responsive React interfaces with',
          '  the editorial team.',
          '',
          '(Details available on request.)',
        ].join('\n'),
    },

    education: {
      description: 'Education background.',
      usage: 'education',
      fn: () =>
        [
          'Education:',
          '',
          '- B.Tech, Computer Science and Engineering',
          '  Indian Institute of Technology, Ropar',
          '  2024 - 2028 | CGPA: 8.11',
          '',
          '- Senior Secondary (CBSE), 2023 | 95.4%',
          '- Secondary (ICSE), 2021 | 94.8%',
          '',
          'JEE Advanced 2024: AIR 2508',
          'JEE Main 2024: 99.72 percentile',
        ].join('\n'),
    },

    socials: {
      description: 'Social links.',
      usage: 'socials',
      fn: () =>
        [
          'Find me online:',
          '',
          'GitHub   : https://github.com/Harsh2005Dalal',
          'LinkedIn : https://www.linkedin.com/in/harsh-dalal-5a4161280/',
          'LeetCode : https://leetcode.com/u/Harsh2005Dalal/',
          'Email    : harsh2005dalalwork@gmail.com',
        ].join('\n'),
    },

    resume: {
      description: 'Resume information.',
      usage: 'resume',
      fn: () =>
        [
          'Resume:',
          '',
          'Open the Resume app from the dock',
          'or visit:',
          'https://portfolio-revamped-two.vercel.app/resume.pdf',
        ].join('\n'),
    },

    email: {
      description: 'Show contact email.',
      usage: 'email',
      fn: () => 'harsh2005dalalwork@gmail.com',
    },

    whoami: {
      description: 'Display current user.',
      usage: 'whoami',
      fn: () => 'Harsh Dalal',
    },

    date: {
      description: 'Show current date and time.',
      usage: 'date',
      fn: () => new Date().toString(),
    },

    clear: {
      description: 'Clear the terminal.',
      usage: 'clear',
      fn: () => {
        terminal.current.clearStdout()
        return ''
      },
    },

    echo: {
      description: 'Echo input text.',
      usage: 'echo <text>',
      fn: (...args) => args.join(' '),
    },
  }

  const COMMANDS = withSpacing(RAW_COMMANDS)

  return (
    <MacWindow windowName={windowName}>
      <div className="cli-window">
        <Terminal
          ref={terminal}
          commands={COMMANDS}
          welcomeMessage={WELCOME}
          promptLabel={'harshdalal:~$'}
          promptLabelStyle={{ color: '#23ac11' }}
          noDefaults
        />
      </div>
    </MacWindow>
  )
}

export default Cli