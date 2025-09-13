import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { FiSearch, FiBell, FiUser, FiChevronDown, FiPlus, FiCheckCircle, FiClock, FiBriefcase, FiMail, FiSettings, FiDollarSign, FiHelpCircle, FiLogOut, FiMenu, FiX, FiStar } from 'react-icons/fi';
import Header from '../../common/Header';
import Sidebar from '../../common/Sidebar';
import Card from '../../common/Card';
import Button from '../../common/Button';
import Modal from '../../common/Modal';

const ProfessionalDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [showInterestModal, setShowInterestModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [availability, setAvailability] = useState('Available');
  const { logout } = useAuth();
  const navigate = useNavigate();

  // Sample data
  const guideProfile = {
    name: "Alex Johnson",
    role: "Full Stack Developer Mentor",
    about: "I specialize in mentoring developers in full-stack JavaScript development, with over 5 years of experience building web applications. I've helped 50+ students successfully complete their projects and land jobs.",
    skills: ["JavaScript", "React", "Node.js", "Express", "MongoDB", "API Development", "Project Management"],
    rating: 4.8,
    reviews: 42,
    completedProjects: 38,
    certifications: [
      "AWS Certified Developer",
      "MERN Stack Certification",
      "Scrum Master Certified"
    ],
    portfolioLinks: [
      { name: "GitHub", url: "github.com/alexjohnson" },
      { name: "LinkedIn", url: "linkedin.com/in/alexjohnson" },
      { name: "Personal Website", url: "alexjohnson.dev" }
    ]
  };

  const availableProjects = [
    {
      id: 1,
      title: "E-commerce Website Development",
      description: "Need help building a React e-commerce site with Node.js backend",
      skills: ["React", "Node.js", "MongoDB"],
      postedBy: "Sarah Miller",
      postedDate: "2 days ago",
      budget: "$500-1000"
    },
    {
      id: 2,
      title: "API Integration Project",
      description: "Looking for guidance on integrating third-party APIs into my application",
      skills: ["JavaScript", "API Development", "Authentication"],
      postedBy: "Michael Chen",
      postedDate: "1 week ago",
      budget: "$300-600"
    }
  ];

  const activeProjects = [
    {
      id: 1,
      title: "Task Management App",
      student: "David Wilson",
      progress: 65,
      milestones: [
        { name: "Database Design", status: "completed", feedback: "Schema looks solid" },
        { name: "Backend API", status: "in-progress", feedback: "Working on authentication" },
        { name: "Frontend UI", status: "pending", feedback: "" }
      ],
      nextMeeting: "May 15, 2023 - 3:00 PM"
    }
  ];

  const completedProjects = [
    {
      id: 1,
      title: "Weather Application",
      student: "Emma Thompson",
      completedDate: "April 10, 2023",
      rating: 5,
      feedback: "Alex was extremely helpful in guiding me through the API integration challenges. His explanations were clear and he was always available when I needed help."
    }
  ];

  const handleShowInterest = (project) => {
    setSelectedProject(project);
    setShowInterestModal(true);
  };

  const submitInterest = () => {
    // API call would go here
    setShowInterestModal(false);
    alert(`Interest shown for project: ${selectedProject.title}`);
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <div className="flex flex-col md:flex-row items-start md:items-center">
          <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
            <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-3xl font-bold text-gray-500">
              AJ
            </div>
          </div>
          <div className="flex-grow">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{guideProfile.name}</h2>
                <p className="text-lg text-[#a7c957]">{guideProfile.role}</p>
              </div>
              <div className="mt-2 md:mt-0">
                <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                  style={{ 
                    backgroundColor: availability === 'Available' ? '#a7c957' : '#f59e0b',
                    color: 'white'
                  }}>
                  {availability}
                </div>
                <Button 
                  size="small"
                  variant="outline"
                  onClick={() => setAvailability(availability === 'Available' ? 'Busy' : 'Available')}
                  className="ml-2"
                >
                  {availability === 'Available' ? 'Set to Busy' : 'Set to Available'}
                </Button>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-gray-600">{guideProfile.about}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-[#a7c957]/10">
              <FiStar className="w-6 h-6 text-[#a7c957]" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Rating</p>
              <p className="text-2xl font-semibold text-gray-900">{guideProfile.rating}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100">
              <FiCheckCircle className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Completed</p>
              <p className="text-2xl font-semibold text-gray-900">{guideProfile.completedProjects}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100">
              <FiClock className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active</p>
              <p className="text-2xl font-semibold text-gray-900">{activeProjects.length}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100">
              <FiBriefcase className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Available</p>
              <p className="text-2xl font-semibold text-gray-900">{availableProjects.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Skills Section */}
      <Card>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Skills & Expertise</h3>
        <div className="flex flex-wrap gap-2">
          {guideProfile.skills.map((skill, index) => (
            <span 
              key={index} 
              className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800"
              style={{ backgroundColor: '#e9f5db' }}
            >
              {skill}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderAvailableProjects = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Available Projects</h3>
        <div className="space-y-4">
          {availableProjects.map((project) => (
            <div key={project.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-medium text-gray-900">{project.title}</h4>
                  <p className="text-gray-600 mt-1">{project.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{project.budget}</p>
                  <p className="text-xs text-gray-500">{project.postedDate}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.skills.map((skill, index) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {skill}
                  </span>
                ))}
              </div>
              
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">Posted by {project.postedBy}</p>
                <Button onClick={() => handleShowInterest(project)}>
                  Show Interest
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderActiveProjects = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Active Projects</h3>
        <div className="space-y-6">
          {activeProjects.map((project) => (
            <div key={project.id} className="border border-gray-200 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-medium text-gray-900">{project.title}</h4>
                  <p className="text-gray-600">Student: {project.student}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{project.progress}%</p>
                  <p className="text-xs text-gray-500">Complete</p>
                </div>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div 
                  className="h-2 bg-[#a7c957] rounded-full" 
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              
              <div className="space-y-3">
                <h5 className="font-medium text-gray-900">Milestones</h5>
                {project.milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium">{milestone.name}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      milestone.status === 'completed' ? 'bg-green-100 text-green-800' :
                      milestone.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {milestone.status}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Next Meeting:</strong> {project.nextMeeting}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderCompletedProjects = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Completed Projects</h3>
        <div className="space-y-4">
          {completedProjects.map((project) => (
            <div key={project.id} className="border border-gray-200 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-medium text-gray-900">{project.title}</h4>
                  <p className="text-gray-600">Student: {project.student}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center">
                    <FiStar className="text-yellow-400 w-4 h-4" />
                    <span className="ml-1 text-sm font-medium">{project.rating}/5</span>
                  </div>
                  <p className="text-xs text-gray-500">{project.completedDate}</p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700 italic">"{project.feedback}"</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'available':
        return renderAvailableProjects();
      case 'active':
        return renderActiveProjects();
      case 'completed':
        return renderCompletedProjects();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navigation Bar */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-2xl font-bold text-[#a7c957]">Experts Advice</Link>
            <div className="hidden md:flex space-x-6">
              <Link to="/" className="text-gray-600 hover:text-[#a7c957] transition-colors">Home</Link>
              <Link to="/auth" className="text-gray-600 hover:text-[#a7c957] transition-colors">Auth</Link>
              <Link to="/user/dashboard" className="text-gray-600 hover:text-[#a7c957] transition-colors">User Dashboard</Link>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            Professional Dashboard
          </div>
        </div>
      </div>

      <Header 
        onSearch={(value) => console.log('Search:', value)}
        onNotificationClick={() => setNotificationsOpen(!notificationsOpen)}
        onProfileClick={(action) => {
          if (action === 'logout') {
            logout();
            navigate('/auth');
          } else if (action === 'payment') {
            navigate('/professional/payment');
          } else if (action === 'profile') {
            navigate('/professional/profile');
          }
        }}
      />

      {/* Notifications Dropdown */}
      {notificationsOpen && (
        <div className="fixed md:absolute right-4 top-16 md:top-14 w-full md:w-80 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
          <div className="px-4 py-2 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-medium">Notifications</h3>
            <button className="text-sm text-[#a7c957]">Mark all as read</button>
          </div>
          <div className="max-h-96 overflow-y-auto">
            <div className="px-4 py-3 border-b border-gray-100 hover:bg-gray-50">
              <p className="text-sm">New project request from Sarah</p>
              <p className="text-xs text-gray-500 mt-1">2 mins ago</p>
            </div>
            <div className="px-4 py-3 border-b border-gray-100 hover:bg-gray-50">
              <p className="text-sm">Meeting reminder: Task Management App</p>
              <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
            </div>
          </div>
          <button className="w-full text-center py-2 text-sm text-[#a7c957] hover:bg-gray-50">
            View all notifications
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-64">
            <Sidebar 
              userType="professional"
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Show Interest Modal */}
      <Modal
        isOpen={showInterestModal}
        onClose={() => setShowInterestModal(false)}
        title="Show Interest in Project"
        size="medium"
      >
        {selectedProject && (
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-gray-900">{selectedProject.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{selectedProject.description}</p>
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                Message to Client
              </label>
              <textarea
                id="message"
                rows="4"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#a7c957] focus:border-[#a7c957]"
                placeholder="Introduce yourself and explain why you're interested in this project..."
              />
            </div>
            
            <div>
              <label htmlFor="proposedRate" className="block text-sm font-medium text-gray-700">
                Proposed Rate (per hour)
              </label>
              <input
                type="number"
                id="proposedRate"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#a7c957] focus:border-[#a7c957]"
                placeholder="50"
              />
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <Button
                variant="secondary"
                onClick={() => setShowInterestModal(false)}
              >
                Cancel
              </Button>
              <Button onClick={submitInterest}>
                Send Interest
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ProfessionalDashboard; 