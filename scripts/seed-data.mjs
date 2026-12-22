import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { createModel } from "../src/lib/utils/schemaBuilder.js";
import {
  AdminModel,
  CourseModel,
  InternshipModel,
  UserModel,
  TestimonialModel,
} from "../src/models/index.js";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("MONGODB_URI missing in .env.local");
  process.exit(1);
}

async function seed() {
  await mongoose.connect(MONGODB_URI, {
    family: 4,
    socketTimeoutMS: 45000,
    connectTimeoutMS: 15000,
  });
  console.log("✅ Connected to MongoDB (IPv4)");

  const Admin = createModel("Admin", AdminModel);
  const Course = createModel("Course", CourseModel);
  const Internship = createModel("Internship", InternshipModel);
  const User = createModel("User", UserModel);
  const Testimonial = createModel("Testimonial", TestimonialModel);

  const adminPasswordHash = await bcrypt.hash("Admin@123", 10);
  const instructorPasswordHash = await bcrypt.hash("Instructor@123", 10);
  const studentPasswordHash = await bcrypt.hash("Student@123", 10);

  // 1. Admin & Instructors
  let mainAdmin = await Admin.findOne({ email: "admin@kpinterns.in" });
  if (!mainAdmin) {
    mainAdmin = await Admin.create({
      name: "KP Interns Admin",
      email: "admin@kpinterns.in",
      mobile: "9876543210",
      password: adminPasswordHash,
      agreeTerms: true,
      role: "Admin",
      bio: "Platform Administrator for KP Interns.",
      verified: true,
    });
  }

  let techInstructor = await Admin.findOne({ email: "rahul.instructor@kpinterns.in" });
  if (!techInstructor) {
    techInstructor = await Admin.create({
      name: "Rahul Sharma",
      email: "rahul.instructor@kpinterns.in",
      mobile: "9876543211",
      password: instructorPasswordHash,
      agreeTerms: true,
      role: "Instructor",
      bio: "Senior Full-Stack Engineer & Cloud Architect with 8+ years of industry experience.",
      verified: true,
    });
  }

  let nonTechInstructor = await Admin.findOne({ email: "priya.instructor@kpinterns.in" });
  if (!nonTechInstructor) {
    nonTechInstructor = await Admin.create({
      name: "Priya Verma",
      email: "priya.instructor@kpinterns.in",
      mobile: "9876543212",
      password: instructorPasswordHash,
      agreeTerms: true,
      role: "Instructor",
      bio: "Management & Digital Strategy Mentor specializing in Business Analytics and HR.",
      verified: true,
    });
  }

  // 2. Courses
  const coursesData = [
    {
      title: "Full-Stack Web Development with Next.js & MongoDB",
      shortDescription: "Build production-ready web apps using React, Next.js App Router, Tailwind CSS, and MongoDB.",
      description: "Master modern full-stack web development from scratch. You will design REST APIs, build responsive UIs with Tailwind CSS, implement JWT authentication, and deploy scalable MongoDB-backed applications.",
      department: "Technical",
      difficultyLevel: "Intermediate",
      instructor: [{ id: techInstructor._id }],
      price: 1499,
      isFree: false,
      accessDuration: "lifetime",
      status: "Published",
      isActive: true,
      tags: ["Next.js", "React", "MongoDB", "Full-Stack"],
      prerequisites: ["Basic HTML, CSS, and JavaScript", "Familiarity with Git"],
      learningOutcomes: [
        "Build full-stack Next.js applications with App Router",
        "Design MongoDB schemas and Mongoose models",
        "Implement secure JWT authentication and role-based access",
      ],
      content: [
        {
          title: "Module 1: Modern React & Next.js Foundations",
          textContent: "Introduction to App Router, Server vs Client Components, and project setup.",
        },
        {
          title: "Module 2: Backend APIs & MongoDB Integration",
          textContent: "Creating route handlers, Mongoose schemas, and CRUD operations.",
        },
        {
          title: "Module 3: Authentication & Deployment",
          textContent: "JWT cookies, protected routes, and production deployment.",
        },
      ],
      publishedAt: new Date(),
    },
    {
      title: "Python Programming & Data Science Fundamentals",
      shortDescription: "Learn Python, NumPy, Pandas, and data visualization for real-world analytics.",
      description: "A comprehensive beginner-to-intermediate course covering Python syntax, data structures, NumPy arrays, Pandas DataFrames, and exploratory data analysis with practical datasets.",
      department: "Technical",
      difficultyLevel: "Beginner",
      instructor: [{ id: techInstructor._id }],
      price: 999,
      isFree: false,
      accessDuration: "6-months",
      status: "Published",
      isActive: true,
      tags: ["Python", "Data Science", "Pandas", "NumPy"],
      prerequisites: ["No prior coding experience required"],
      learningOutcomes: [
        "Write clean, modular Python code",
        "Clean and analyze datasets using Pandas",
        "Create insightful charts and summary reports",
      ],
      content: [
        {
          title: "Module 1: Python Basics & Control Flow",
          textContent: "Variables, loops, functions, and data structures in Python.",
        },
        {
          title: "Module 2: Data Manipulation with Pandas",
          textContent: "Loading CSVs, filtering, grouping, and handling missing values.",
        },
      ],
      publishedAt: new Date(),
    },
    {
      title: "Git, GitHub & Open Source Workflow Essentials",
      shortDescription: "Free starter course on version control, branching, pull requests, and collaboration.",
      description: "Learn essential developer workflows with Git and GitHub. Understand commits, branches, merge conflicts, pull requests, and team collaboration best practices.",
      department: "Technical",
      difficultyLevel: "Beginner",
      instructor: [{ id: techInstructor._id }],
      price: 0,
      isFree: true,
      accessDuration: "lifetime",
      status: "Published",
      isActive: true,
      tags: ["Git", "GitHub", "Version Control"],
      prerequisites: ["Basic computer literacy"],
      learningOutcomes: [
        "Manage code history using Git",
        "Collaborate with teams via GitHub Pull Requests",
      ],
      content: [
        {
          title: "Module 1: Git Init, Commit & Branching",
          textContent: "Core Git commands and local repository workflows.",
        },
      ],
      publishedAt: new Date(),
    },
    {
      title: "Digital Marketing, SEO & Business Communication",
      shortDescription: "Master SEO, social media strategy, content marketing, and corporate communication.",
      description: "Designed for management and commerce students, this course covers search engine optimization, campaign analytics, brand positioning, and professional business communication.",
      department: "NonTechnical",
      difficultyLevel: "Beginner",
      instructor: [{ id: nonTechInstructor._id }],
      price: 799,
      isFree: false,
      accessDuration: "6-months",
      status: "Published",
      isActive: true,
      tags: ["Digital Marketing", "SEO", "Communication"],
      prerequisites: ["Interest in marketing and business strategy"],
      learningOutcomes: [
        "Plan and execute SEO & social media campaigns",
        "Write persuasive business proposals and emails",
      ],
      content: [
        {
          title: "Module 1: SEO & Content Strategy",
          textContent: "Keyword research, on-page SEO, and content calendars.",
        },
        {
          title: "Module 2: Analytics & Corporate Communication",
          textContent: "Measuring campaign ROI and presenting reports.",
        },
      ],
      publishedAt: new Date(),
    },
  ];

  const createdCourses = [];
  for (const c of coursesData) {
    let existing = await Course.findOne({ title: c.title });
    if (!existing) {
      existing = await Course.create(c);
    }
    createdCourses.push(existing);
  }

  // 3. Internships
  const internshipsData = [
    {
      title: "Full-Stack Web Development Industrial Internship",
      position: "Full-Stack Developer Intern",
      shortDescription: "Hands-on 4-week industrial internship building modern web apps with Next.js and MongoDB.",
      description: "Work on real-world web engineering tasks including frontend UI components, REST APIs, database modeling, and deployment. Includes mentor reviews and certification.",
      createdBy: mainAdmin._id,
      company: "Kpinterns",
      degree: ["Diploma", "B.Tech", "BCA", "MCA"],
      department: [
        "Computer Science & Engineering",
        "Information Technology (IT)",
        "Software Engineering",
      ],
      domain: "Web Development",
      internshipType: "Project-Based",
      mode: "Online",
      duration: "4 Weeks",
      skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "MongoDB"],
      requirements: ["Basic knowledge of JavaScript and HTML/CSS", "Laptop with stable internet"],
      responsibilities: [
        "Build responsive UI components",
        "Implement backend API routes and database queries",
        "Submit weekly project assignments",
      ],
      instructor: [{ id: techInstructor._id }],
      RegistrationFee: { amount: 499, currency: "INR" },
      stipend: { type: "Performance-Based", amount: "Up to ₹5,000" },
      benefits: ["Internship Offer Letter", "Completion Certificate", "Mentor Feedback"],
      perks: ["Flexible Online Schedule", "Live Project Portfolio"],
      certificateOffered: true,
      status: "Published",
      isActive: true,
      tags: ["Web Development", "Next.js", "MongoDB"],
      content: [
        {
          title: "Week 1: UI Architecture & Responsive Design",
          textContent: "Build a responsive landing page and navigation layout.",
          assignmentTitle: "Landing Page UI",
          assignmentDesc: "Submit a GitHub repository link with a responsive landing page.",
        },
        {
          title: "Week 2: Backend APIs & Database Integration",
          textContent: "Create CRUD endpoints connected to MongoDB.",
          assignmentTitle: "REST API Module",
          assignmentDesc: "Implement GET and POST endpoints with validation.",
        },
      ],
      test: {
        status: "Published",
        questions: [
          {
            questionText: "Which HTTP method is typically used to create a new resource in REST APIs?",
            options: ["GET", "POST", "DELETE", "HEAD"],
            correctOptionIndex: 1,
          },
          {
            questionText: "Which database stores data in flexible JSON-like BSON documents?",
            options: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
            correctOptionIndex: 2,
          },
        ],
      },
      publishedAt: new Date(),
    },
    {
      title: "Python & AI/ML Virtual Internship",
      position: "Python & ML Intern",
      shortDescription: "6-week guided internship covering Python data pipelines and machine learning models.",
      description: "Gain practical experience in Python, data preprocessing, and supervised machine learning algorithms through structured weekly tasks and a capstone project.",
      createdBy: mainAdmin._id,
      company: "Kpinterns",
      degree: ["Diploma", "B.Tech", "BCA", "MCA", "BSc"],
      department: [
        "Computer Science & Engineering",
        "Artificial Intelligence (AI)",
        "Artificial Intelligence & Machine Learning (AI & ML)",
        "Data Science",
      ],
      domain: "AI & Machine Learning",
      internshipType: "Summer",
      mode: "Online",
      duration: "6 Weeks",
      skills: ["Python", "Pandas", "Scikit-Learn", "Data Analysis"],
      requirements: ["Basic Python programming knowledge"],
      responsibilities: [
        "Clean and preprocess structured datasets",
        "Train and evaluate classification/regression models",
      ],
      instructor: [{ id: techInstructor._id }],
      RegistrationFee: { amount: 599, currency: "INR" },
      stipend: { type: "Unpaid", amount: "Certificate & LOR" },
      benefits: ["Offer Letter", "Completion Certificate", "Project Evaluation"],
      perks: ["Weekend Doubt Sessions", "Capstone Project"],
      certificateOffered: true,
      status: "Published",
      isActive: true,
      tags: ["Python", "Machine Learning", "AI"],
      content: [
        {
          title: "Week 1: Exploratory Data Analysis",
          textContent: "Analyze datasets using Pandas and Matplotlib.",
          assignmentTitle: "EDA Notebook",
          assignmentDesc: "Submit a Jupyter Notebook with dataset insights.",
        },
      ],
      test: {
        status: "Published",
        questions: [
          {
            questionText: "Which Python library is primarily used for tabular data manipulation?",
            options: ["Pandas", "Flask", "Pygame", "Requests"],
            correctOptionIndex: 0,
          },
        ],
      },
      publishedAt: new Date(),
    },
    {
      title: "Civil & AutoCAD Structural Design Internship",
      position: "Civil CAD Intern",
      shortDescription: "4-week practical internship on 2D drafting, 3D modeling, and site estimation.",
      description: "Designed for Civil Engineering students to master AutoCAD floor plans, structural detailing, and quantity estimation for residential and commercial projects.",
      createdBy: mainAdmin._id,
      company: "Kpinterns",
      degree: ["Diploma", "B.Tech"],
      department: ["Civil Engineering", "Architecture Engineering"],
      domain: "Civil & CAD Design",
      internshipType: "Summer",
      mode: "Hybrid",
      duration: "4 Weeks",
      skills: ["AutoCAD", "2D Drafting", "Quantity Estimation"],
      requirements: ["Civil Engineering or Architecture student"],
      responsibilities: [
        "Draft 2D residential floor plans",
        "Prepare basic bill of quantities",
      ],
      instructor: [{ id: techInstructor._id }],
      RegistrationFee: { amount: 499, currency: "INR" },
      stipend: { type: "Unpaid", amount: "Certificate" },
      benefits: ["Industrial Certificate", "Offer Letter"],
      perks: ["Drawing Templates", "Mentor Review"],
      certificateOffered: true,
      status: "Published",
      isActive: true,
      tags: ["Civil", "AutoCAD", "Engineering"],
      content: [
        {
          title: "Week 1: AutoCAD 2D Floor Plan Drafting",
          textContent: "Learn layers, dimensions, and standard building layouts.",
          assignmentTitle: "2BHK Floor Plan",
          assignmentDesc: "Upload PDF/DWG of a 2BHK residential floor plan.",
        },
      ],
      test: {
        status: "Published",
        questions: [
          {
            questionText: "Which AutoCAD command is used to create parallel lines at a specified distance?",
            options: ["TRIM", "OFFSET", "FILLET", "MIRROR"],
            correctOptionIndex: 1,
          },
        ],
      },
      publishedAt: new Date(),
    },
    {
      title: "Digital Marketing & Business Growth Internship",
      position: "Digital Marketing Intern",
      shortDescription: "4-week internship on SEO, social media campaigns, and lead generation.",
      description: "Learn practical digital marketing workflows by planning content calendars, conducting keyword research, and analyzing campaign metrics.",
      createdBy: mainAdmin._id,
      company: "Kpinterns",
      degree: ["BBA", "BCom", "BA", "BCA", "B.Tech"],
      department: ["Management", "Commerce", "Computer Science & Engineering"],
      domain: "Digital Marketing",
      internshipType: "Part-Time",
      mode: "Online",
      duration: "4 Weeks",
      skills: ["SEO", "Social Media Marketing", "Content Writing", "Analytics"],
      requirements: ["Good written communication skills"],
      responsibilities: [
        "Conduct keyword research for target audiences",
        "Design weekly social media campaign plans",
      ],
      instructor: [{ id: nonTechInstructor._id }],
      RegistrationFee: { amount: 399, currency: "INR" },
      stipend: { type: "Performance-Based", amount: "Up to ₹3,000" },
      benefits: ["Offer Letter", "Internship Certificate"],
      perks: ["Flexible Hours", "Portfolio Case Study"],
      certificateOffered: true,
      status: "Published",
      isActive: true,
      tags: ["Marketing", "SEO", "BBA", "BCom"],
      content: [
        {
          title: "Week 1: Keyword Research & On-Page SEO",
          textContent: "Identify high-intent keywords and optimize landing pages.",
          assignmentTitle: "SEO Audit Report",
          assignmentDesc: "Submit a 1-page SEO audit for a sample website.",
        },
      ],
      test: {
        status: "Published",
        questions: [
          {
            questionText: "What does SEO stand for?",
            options: [
              "Search Engine Optimization",
              "Social Engagement Outreach",
              "System Entry Operation",
              "Sales Efficiency Order",
            ],
            correctOptionIndex: 0,
          },
        ],
      },
      publishedAt: new Date(),
    },
  ];

  const createdInternships = [];
  for (const item of internshipsData) {
    let existing = await Internship.findOne({ title: item.title });
    if (!existing) {
      existing = await Internship.create(item);
    }
    createdInternships.push(existing);
  }

  // 4. Users (Students)
  const usersData = [
    {
      fullName: "Aarav Kumar",
      email: "aarav.student@kpinterns.in",
      phone: "9123456780",
      gender: "Male",
      parentName: "Rajesh Kumar",
      university: "STATE BOARD OF TEACHNICAL EDUCATION PATNA (SBTE PATNA)",
      college: "Government Polytechnic, Patna-13 (Gulzarbagh)",
      degree: "Diploma",
      department: "Computer Science & Engineering",
      rollNumber: "CS-2024-014",
      semester: "5th",
      session: "2024-2027",
      registrationNumber: "REG-KPI-2026-001",
      password: studentPasswordHash,
      verified: true,
      ActiveCources: [
        {
          course: createdCourses[0]._id,
          courseStatus: "Active",
          progress: 45,
          paymentStatus: true,
          amount: 1499,
          originalAmount: 1499,
        },
      ],
      ActiveInternship: [
        {
          internship: createdInternships[0]._id,
          internshipStatus: "Active",
          progress: 50,
          paymentStatus: true,
          amount: 499,
          originalAmount: 499,
        },
      ],
    },
    {
      fullName: "Ananya Singh",
      email: "ananya.student@kpinterns.in",
      phone: "9123456781",
      gender: "Female",
      parentName: "Suresh Singh",
      university: "STATE BOARD OF TEACHNICAL EDUCATION PATNA (SBTE PATNA)",
      college: "Government Polytechnic, Patna-13 (Gulzarbagh)",
      degree: "B.Tech",
      department: "Artificial Intelligence & Machine Learning (AI & ML)",
      rollNumber: "AIML-2024-022",
      semester: "6th",
      session: "2023-2027",
      registrationNumber: "REG-KPI-2026-002",
      password: studentPasswordHash,
      verified: true,
      ActiveCources: [
        {
          course: createdCourses[1]._id,
          courseStatus: "Active",
          progress: 70,
          paymentStatus: true,
          amount: 999,
          originalAmount: 999,
        },
      ],
      ActiveInternship: [
        {
          internship: createdInternships[1]._id,
          internshipStatus: "Active",
          progress: 40,
          paymentStatus: true,
          amount: 599,
          originalAmount: 599,
        },
      ],
    },
    {
      fullName: "Rohan Verma",
      email: "rohan.student@kpinterns.in",
      phone: "9123456782",
      gender: "Male",
      parentName: "Mahesh Verma",
      university: "STATE BOARD OF TEACHNICAL EDUCATION PATNA (SBTE PATNA)",
      college: "Government Polytechnic, Patna-13 (Gulzarbagh)",
      degree: "Diploma",
      department: "Civil Engineering",
      rollNumber: "CE-2024-009",
      semester: "4th",
      session: "2024-2027",
      registrationNumber: "REG-KPI-2026-003",
      password: studentPasswordHash,
      verified: true,
      ActiveCources: [
        {
          course: createdCourses[2]._id,
          courseStatus: "Completed",
          progress: 100,
          paymentStatus: true,
          amount: 0,
          originalAmount: 0,
        },
      ],
      ActiveInternship: [
        {
          internship: createdInternships[2]._id,
          internshipStatus: "Active",
          progress: 60,
          paymentStatus: true,
          amount: 499,
          originalAmount: 499,
        },
      ],
    },
  ];

  const createdUsers = [];
  for (const u of usersData) {
    let existing = await User.findOne({ email: u.email });
    if (!existing) {
      existing = await User.create(u);
    }
    createdUsers.push(existing);
  }

  // 5. Testimonials (Approved)
  const testimonialsData = [
    {
      user: createdUsers[0]._id,
      name: createdUsers[0].fullName,
      comment: "The Full-Stack Web Development internship gave me real hands-on confidence with Next.js and MongoDB.",
      rating: 5,
      role: "Diploma CSE Student",
      university: "SBTE Patna",
      status: "Approved",
    },
    {
      user: createdUsers[1]._id,
      name: createdUsers[1].fullName,
      comment: "Great mentorship and structured weekly assignments. The Python & AI/ML track was super practical.",
      rating: 5,
      role: "B.Tech AI & ML Student",
      university: "SBTE Patna",
      status: "Approved",
    },
    {
      user: createdUsers[2]._id,
      name: createdUsers[2].fullName,
      comment: "Clear guidance on AutoCAD drafting and industrial project submission. Highly recommended for diploma students.",
      rating: 5,
      role: "Diploma Civil Student",
      university: "SBTE Patna",
      status: "Approved",
    },
  ];

  for (const t of testimonialsData) {
    const existing = await Testimonial.findOne({ user: t.user });
    if (!existing) {
      await Testimonial.create(t);
    }
  }

  console.log("✅ Seed complete!");
  console.log(`   Admins/Instructors: ${await Admin.countDocuments()}`);
  console.log(`   Courses: ${await Course.countDocuments()}`);
  console.log(`   Internships: ${await Internship.countDocuments()}`);
  console.log(`   Users: ${await User.countDocuments()}`);
  console.log(`   Testimonials: ${await Testimonial.countDocuments()}`);

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
