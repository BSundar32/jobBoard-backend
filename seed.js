const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Job = require('./models/Job');

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');

  await User.deleteMany();
  await Job.deleteMany();

  const employer = await User.create({ name: 'TechCorp HR', email: 'employer@jobboard.com', password: 'employer123', role: 'employer', company: 'TechCorp Solutions' });
  await User.create({ name: 'Demo Seeker', email: 'seeker@jobboard.com', password: 'seeker123', role: 'jobseeker' });
  await User.create({ name: 'Admin', email: 'admin@jobboard.com', password: 'admin123', role: 'admin' });
  console.log('Users created');

  const jobs = [
    { title: 'Frontend Developer', company: 'TechCorp Solutions', location: 'Chennai, India', type: 'Full-time', category: 'Engineering', description: 'We are looking for a skilled Frontend Developer with strong React.js experience to join our growing product team. You will work on building responsive, performant web applications for our enterprise clients.', requirements: ['2+ years React.js', 'Strong CSS/Tailwind knowledge', 'REST API integration', 'Git workflow'], skills: ['React.js', 'JavaScript', 'Tailwind CSS', 'Redux'], salaryMin: 600000, salaryMax: 1000000, experience: '2-5 years', postedBy: employer._id },
    { title: 'Node.js Backend Engineer', company: 'TechCorp Solutions', location: 'Remote', type: 'Remote', category: 'Engineering', description: 'Join our backend team to design and build scalable REST APIs using Node.js and Express. Experience with MongoDB and microservices architecture preferred.', requirements: ['Node.js & Express', 'MongoDB', 'JWT Auth', 'API design'], skills: ['Node.js', 'Express.js', 'MongoDB', 'Docker'], salaryMin: 700000, salaryMax: 1200000, experience: '2-5 years', postedBy: employer._id },
    { title: 'UI/UX Designer', company: 'TechCorp Solutions', location: 'Bengaluru, India', type: 'Full-time', category: 'Design', description: 'We need a creative UI/UX designer who can translate user needs into intuitive product experiences. You will own end-to-end design for our SaaS product suite.', requirements: ['Figma expertise', 'User research', 'Prototyping', 'Design systems'], skills: ['Figma', 'Adobe XD', 'Prototyping', 'Wireframing'], salaryMin: 500000, salaryMax: 900000, experience: '1-2 years', postedBy: employer._id },
    { title: 'MERN Stack Intern', company: 'TechCorp Solutions', location: 'Chennai, India', type: 'Internship', category: 'Engineering', description: 'Exciting internship opportunity for fresh graduates or final year students. You will work on real projects under senior mentorship and gain hands-on MERN stack experience.', requirements: ['Basic React knowledge', 'Node.js fundamentals', 'Good communication', 'Eagerness to learn'], skills: ['React.js', 'Node.js', 'MongoDB', 'HTML/CSS'], salaryMin: 15000, salaryMax: 20000, experience: 'Fresher', postedBy: employer._id },
    { title: 'DevOps Engineer', company: 'TechCorp Solutions', location: 'Remote', type: 'Contract', category: 'DevOps', description: 'Contract role for an experienced DevOps engineer to set up and manage our CI/CD pipelines, cloud infrastructure, and deployment processes.', requirements: ['AWS/GCP experience', 'Docker & Kubernetes', 'CI/CD pipelines', 'Linux administration'], skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform'], salaryMin: 900000, salaryMax: 1500000, experience: '5+ years', postedBy: employer._id },
    { title: 'Product Manager', company: 'TechCorp Solutions', location: 'Mumbai, India', type: 'Full-time', category: 'Product', description: 'Lead product strategy and roadmap for our flagship SaaS platform. Work closely with engineering, design and business teams to deliver impactful features.', requirements: ['Product roadmap ownership', 'Agile / Scrum', 'Data-driven decisions', 'Stakeholder management'], skills: ['Jira', 'Product Strategy', 'User Research', 'Analytics'], salaryMin: 1200000, salaryMax: 2000000, experience: '5+ years', postedBy: employer._id },
  ];

  await Job.insertMany(jobs);
  console.log(`${jobs.length} jobs seeded`);
  console.log('\nDemo credentials:');
  console.log('Employer: employer@jobboard.com / employer123');
  console.log('Seeker:   seeker@jobboard.com  / seeker123');
  console.log('Admin:    admin@jobboard.com   / admin123');

  process.exit();
};

seed().catch(err => { console.error(err); process.exit(1); });
