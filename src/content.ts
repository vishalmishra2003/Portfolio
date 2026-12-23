import { BookOpenText, Gamepad2, GraduationCap, PackageCheck, UsersRound, type LucideIcon } from 'lucide-react'

export const github = 'https://github.com/vishalmishra2003'
export const linkedin = 'https://www.linkedin.com/in/vishal-mishra-a39928187/'
export const email = 'vishalmishra.7112003@gmail.com'

export type Project = {
  name: string
  repo: string
  demo?: string
  summary: string
  details: string[]
  stack: string[]
}

export const projects: (Project & { image: string })[] = [
  {
    name: 'CodeShare',
    image: './codeshare.webp',
    repo: 'CodeShare',
    summary: 'A shared code editor where developers can write and edit together in real time.',
    details: [
      'I wanted two developers to be able to work on the same piece of code without sending snippets back and forth.',
      'React and WebSockets keep connected editors in sync. I used Node.js, Express, and MongoDB for the backend, added JWT authentication and role-based permissions, and deployed the application on AWS.',
    ],
    stack: ['React', 'Node.js', 'WebSockets', 'AWS'],
  },
  {
    name: 'DocSmith',
    image: './docsmith.webp',
    repo: 'DocSmith',
    demo: 'https://doc-smith-sandy.vercel.app',
    summary: 'A document builder with a live A4 preview and exports to PDF and Word.',
    details: [
      'DocSmith lets you build a document in your browser, from the letterhead and recipient details down to tables, notes, and a signature.',
      'I paired each form field with a live preview so you can check the layout while you type. Export a PDF to share the finished page, or download a DOCX to keep editing in Word.',
    ],
    stack: ['React', 'TypeScript', 'Vite'],
  },
  {
    name: 'Ukriti',
    image: './ukriti.webp',
    repo: 'Ukriti-Ecommerce-Platform',
    summary: 'An online store with real-time order tracking and a product catalog managed in Strapi.',
    details: [
      'I built a responsive storefront in React and SCSS so customers can browse products and follow their orders on mobile or desktop.',
      'On the management side, I connected the catalog to Strapi and added role-based access to separate customer and staff workflows. I deployed Ukriti on Google Cloud.',
    ],
    stack: ['React', 'SCSS', 'Strapi', 'Google Cloud'],
  },
]

export const moreProjects: (Project & { icon: LucideIcon })[] = [
  {
    name: 'ManagementTool',
    repo: 'ManagementTool',
    icon: UsersRound,
    summary: 'Student records, attendance, and fee payments in one admin dashboard.',
    details: [
      'Staff can organize students into batches, record attendance, and track fees across courses.',
      'I built the dashboard with React, TypeScript, and AG Grid. An Express API stores records in MongoDB and controls which actions each user can take.',
    ],
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Express', 'MongoDB'],
  },
  {
    name: 'Apex-Project',
    repo: 'Apex-Project',
    demo: 'https://www.apextrontutorial.com/',
    icon: GraduationCap,
    summary: 'A course directory and website for Apextron Educare.',
    details: [
      'I built the public website for Apextron Educare so students and families can explore the programs on offer.',
      'The site has dedicated pages for school courses, science, commerce, and English. I used HTML and CSS for the pages and JavaScript for navigation.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    name: 'EcommerceManagementSystem',
    repo: 'EcommerceManagementSystem',
    icon: PackageCheck,
    summary: 'Live order tracking for customers, delivery partners, and store admins.',
    details: [
      'I built separate views for each role. Customers can browse products and follow their orders, delivery partners can update deliveries, and admins can monitor progress.',
      'Socket.IO sends status changes to the React dashboard as they happen. The backend uses Express and MongoDB to manage products, users, and orders.',
    ],
    stack: ['React', 'Socket.IO', 'Express', 'MongoDB'],
  },
  {
    name: 'Blogie',
    repo: 'Blogie',
    icon: BookOpenText,
    summary: 'A blogging platform for writing, editing, and publishing posts.',
    details: [
      'Readers can browse posts and open individual articles. Authors can sign in to create, revise, or delete their work.',
      'I used React Router for the reading and editing screens, with a Node.js API and MongoDB for user accounts and posts.',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
  },
  {
    name: 'Rock Paper Scissor Game',
    repo: 'RockPaperScissor',
    demo: 'https://vishalmishra2003.github.io/RockPaperScissor/',
    icon: Gamepad2,
    summary: 'A browser game with a randomized computer opponent.',
    details: [
      'Pick rock, paper, or scissors and start a round. The computer makes a random choice, then the game shows both moves and the result.',
      'I built this small game using plain JavaScript to handle clicks, compare moves, and update the page without a reload.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Crework India Pvt. Ltd.',
    dates: 'Oct 2025 – Present',
    description: 'I built a quiz that turns a reader’s answers into a personalized AI storybook. I also rebuilt the interface from Figma designs. After the redesign, user retention and organic traffic each grew by 50%.',
    focus: 'I built the serverless backend with AWS CDK, Lambda, and API Gateway. Stripe webhooks trigger order updates in DynamoDB, and the system generates print-ready PDFs in S3 for fulfillment through Gelato.',
    stack: ['AWS CDK', 'Lambda', 'API Gateway', 'DynamoDB', 'S3', 'Stripe'],
  },
  {
    role: 'Associate Software Engineer',
    company: 'Intivion Technologies',
    dates: 'Jun 2024 – Aug 2025',
    description: 'I replaced repeated requests for trade activity with live updates over WebSockets and RabbitMQ, reducing server load.',
    focus: 'I built single-page React applications that could upload, parse, and display CSV data. I also refactored legacy modules to improve stability and performance.',
    stack: ['JavaScript', 'React', 'WebSockets', 'RabbitMQ'],
  },
]
