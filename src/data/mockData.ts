/**
 * Mock data for Zasker platform
 * This simulates the data that would come from a backend API
 * Replace with actual API calls when connecting to MERN backend
 */

import { Problem, Solution, User, Category, CompanyAnalytics, SolverAnalytics } from '@/types';

// Sample problems for demonstration
export const mockProblems: Problem[] = [
  {
    id: '1',
    title: 'Build a Responsive E-commerce Product Page',
    description: 'Create a fully responsive product page for an e-commerce website. The page should include product images carousel, size/color selection, add to cart functionality, and customer reviews section. Must work on mobile, tablet, and desktop devices.',
    category: 'Web Development',
    difficulty: 'medium',
    reward: 50,
    companyId: 'c1',
    companyName: 'TechMart Solutions',
    createdAt: '2024-01-15',
    status: 'open',
  },
  {
    id: '2',
    title: 'Sentiment Analysis Model for Customer Reviews',
    description: 'Develop a machine learning model that can accurately classify customer reviews as positive, negative, or neutral. The model should be trained on provided dataset and achieve at least 85% accuracy. Include data preprocessing and model evaluation metrics.',
    category: 'Machine Learning',
    difficulty: 'hard',
    reward: 85,
    companyId: 'c2',
    companyName: 'DataDriven Inc',
    createdAt: '2024-01-14',
    status: 'open',
  },
  {
    id: '3',
    title: 'Simple REST API for Task Management',
    description: 'Create a basic REST API using Node.js and Express that allows users to create, read, update, and delete tasks. Include user authentication with JWT tokens. Provide clear documentation for all endpoints.',
    category: 'Web Development',
    difficulty: 'easy',
    reward: 25,
    companyId: 'c1',
    companyName: 'TechMart Solutions',
    createdAt: '2024-01-13',
    status: 'open',
  },
  {
    id: '4',
    title: 'Mobile App UI Design Implementation',
    description: 'Implement a mobile-first UI for a fitness tracking app based on provided Figma designs. Use React Native and ensure smooth animations and transitions. The app should include dashboard, workout logging, and progress charts screens.',
    category: 'Mobile Development',
    difficulty: 'medium',
    reward: 60,
    companyId: 'c3',
    companyName: 'FitLife Apps',
    createdAt: '2024-01-12',
    status: 'open',
  },
  {
    id: '5',
    title: 'Sales Data Visualization Dashboard',
    description: 'Create an interactive dashboard that visualizes sales data using Python and libraries like Plotly or Matplotlib. The dashboard should include sales trends, regional breakdown, product performance, and forecasting charts.',
    category: 'Data Science',
    difficulty: 'medium',
    reward: 45,
    companyId: 'c2',
    companyName: 'DataDriven Inc',
    createdAt: '2024-01-11',
    status: 'open',
  },
  {
    id: '6',
    title: 'CI/CD Pipeline for Microservices',
    description: 'Set up a complete CI/CD pipeline using GitHub Actions or Jenkins for a microservices architecture. Include automated testing, Docker containerization, and deployment to AWS ECS or Kubernetes.',
    category: 'DevOps',
    difficulty: 'hard',
    reward: 95,
    companyId: 'c4',
    companyName: 'CloudFirst Technologies',
    createdAt: '2024-01-10',
    status: 'open',
  },
  {
    id: '7',
    title: 'Basic Landing Page with Contact Form',
    description: 'Create a simple, clean landing page for a startup. Include hero section, features list, testimonials, and a working contact form. The design should be modern and mobile-responsive.',
    category: 'Web Development',
    difficulty: 'easy',
    reward: 15,
    companyId: 'c5',
    companyName: 'StartupXYZ',
    createdAt: '2024-01-09',
    status: 'open',
  },
  {
    id: '8',
    title: 'Security Audit for Web Application',
    description: 'Perform a comprehensive security audit on a Node.js web application. Identify vulnerabilities including SQL injection, XSS, CSRF, and authentication flaws. Provide a detailed report with remediation steps.',
    category: 'Security',
    difficulty: 'hard',
    reward: 100,
    companyId: 'c4',
    companyName: 'CloudFirst Technologies',
    createdAt: '2024-01-08',
    status: 'open',
  },
];

// Sample solutions for demonstration
export const mockSolutions: Solution[] = [
  {
    id: 's1',
    problemId: '1',
    solverId: 'u1',
    solverName: 'Alex Developer',
    content: 'I have implemented the responsive e-commerce page using React and Tailwind CSS. The carousel uses Swiper.js for smooth transitions. All breakpoints are handled for mobile, tablet, and desktop views. Repository link: github.com/alex/ecommerce-page',
    submittedAt: '2024-01-16',
    status: 'pending',
  },
  {
    id: 's2',
    problemId: '3',
    solverId: 'u2',
    solverName: 'Sam Coder',
    content: 'REST API completed with Express.js. Includes JWT authentication, CRUD operations for tasks, and comprehensive API documentation using Swagger. All endpoints tested with Postman. Code: github.com/sam/task-api',
    submittedAt: '2024-01-14',
    status: 'accepted',
    isBestSolution: true,
  },
  {
    id: 's3',
    problemId: '1',
    solverId: 'u2',
    solverName: 'Sam Coder',
    content: 'Implemented with Vue.js and Bootstrap. Fully responsive and accessibility compliant.',
    submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    status: 'pending',
  },
  {
    id: 's4',
    problemId: '2',
    solverId: 'u3',
    solverName: 'Data Wizard',
    content: 'Used BERT model for sentiment analysis. Accuracy 89% on validation set.',
    submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    status: 'pending',
  },
];

// Available categories for filtering
export const categories: Category[] = [
  'Web Development',
  'Data Science',
  'Machine Learning',
  'Mobile Development',
  'DevOps',
  'Security',
  'Other',
];

// Mock Analytics Data
const generateDailyStats = () => {
  const stats = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    stats.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      views: Math.floor(Math.random() * 50) + 10,
      submissions: Math.floor(Math.random() * 5),
    });
  }
  return stats;
};

export const mockCompanyAnalytics: CompanyAnalytics = {
  companyId: 'c1',
  totalViews: 1245,
  totalSubmissions: 48,
  activeProblems: 3,
  acceptanceRate: 65,
  viewsOverTime: generateDailyStats(),
  categoryDistribution: [
    { name: 'Web Dev', value: 45 },
    { name: 'Mobile', value: 25 },
    { name: 'Data Sci', value: 20 },
    { name: 'DevOps', value: 10 },
  ],
};

// Mock Solver Analytics
export const mockSolverAnalytics: SolverAnalytics = {
  userId: 'u1',
  totalEarnings: 1250,
  problemsSolved: 15,
  successRate: 88,
  earningsHistory: [
    { date: 'Jan 01', amount: 50 },
    { date: 'Jan 05', amount: 120 },
    { date: 'Jan 10', amount: 80 },
    { date: 'Jan 15', amount: 200 },
    { date: 'Jan 20', amount: 150 },
    { date: 'Jan 25', amount: 300 },
    { date: 'Jan 30', amount: 350 },
  ],
  categoryPerformance: [
    { name: 'Web Dev', solved: 8 },
    { name: 'Mobile', solved: 4 },
    { name: 'Backend', solved: 3 },
  ],
};

// Mock Current User (Solver)
export const mockCurrentUser: User = {
  id: 'u1',
  email: 'alex@example.com',
  name: 'Alex Developer',
  role: 'solver',
  avatar: 'https://github.com/shadcn.png',
  bio: 'Full Stack Developer | React & Node.js Enthusiast',
  githubProfile: 'https://github.com/alexdev',
  totalEarnings: 1250,
  solvedCount: 15,
  paymentMethods: [
    {
      id: 'pm1',
      type: 'paypal',
      details: 'alex@example.com',
      isDefault: true,
    },
    {
      id: 'pm2',
      type: 'bank_transfer',
      details: '**** **** **** 1234',
      isDefault: false,
    },
  ],
};
