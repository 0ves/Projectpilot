import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiEdit, FiMail, FiPhone, FiMapPin, FiCalendar, FiAward, FiStar, FiMessageSquare, FiEye, FiPlus, FiCheckCircle, FiClock, FiBriefcase, FiDollarSign, FiUsers, FiTrendingUp } from 'react-icons/fi';
import { useAuth } from '../../../context/AuthContext';

const WorkingProfessional_Profile = () => {
  const { user: authUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [availability, setAvailability] = useState('Available');
  const [showInterestModal, setShowInterestModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [skillFilters, setSkillFilters] = useState([]);
  const [dateFilter, setDateFilter] = useState('all');
  const [filteredProjects, setFilteredProjects] = useState([]);

  // Sample professional data - in real app, this would come from API
  const [professional, setProfessional] = useState({
    name: authUser?.name || "Alex Johnson",
    email: authUser?.email || "alex@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    role: "Full Stack Developer Mentor",
    bio: "I specialize in mentoring developers in full-stack JavaScript development, with over 5 years of experience building web applications. I've helped 50+ students successfully complete their projects and land jobs.",
    joinDate: "January 2023",
    skills: ["JavaScript", "React", "Node.js", "Express", "MongoDB", "API Development", "Project Management", "TypeScript"],
    experience: "5-10 years",
    hourlyRate: "$75",
    rating: 4.8,
    reviews: 42,
    completedProjects: 38,
    activeProjects: 2,
    totalEarnings: "$28,500",
    certifications: [
      "AWS Certified Developer",
      "MERN Stack Certification",
      "Scrum Master Certified"
    ],
    portfolioLinks: [
      { name: "GitHub", url: "github.com/alexjohnson" },
      { name: "LinkedIn", url: "linkedin.com/in/alexjohnson" },
      { name: "Personal Website", url: "alexjohnson.dev" }
    ],
    projects: {
      available: [
        { id: 1, title: "E-commerce Website Development", description: "Need help building a React e-commerce site with Node.js backend", skills: ["React", "Node.js", "MongoDB"], postedBy: "Sarah Miller", budget: "$500-1000" },
        { id: 2, title: "API Integration Project", description: "Looking for guidance on integrating third-party APIs", skills: ["JavaScript", "API Development"], postedBy: "Michael Chen", budget: "$300-600" }
      ],
      active: [
        { id: 3, title: "Task Management App", student: "David Wilson", progress: 65, budget: "$800-1200", milestones: [
          { name: "Database Design", status: "completed", feedback: "Schema looks solid" },
          { name: "Backend API", status: "in-progress", feedback: "Working on authentication" },
          { name: "Frontend UI", status: "pending", feedback: "" }
        ]}
      ],
      completed: [
        { id: 4, title: "Weather Application", student: "Emma Thompson", completedDate: "April 10, 2023", rating: 5, earnings: "$600" }
      ]
    },
    stats: {
      totalProjects: 42,
      completedProjects: 38,
      activeProjects: 2,
      totalEarnings: "$28,500",
      averageRating: 4.8,
      responseTime: "2 hours"
    }
  });

  const [editForm, setEditForm] = useState({
    name: professional.name,
    bio: professional.bio,
    phone: professional.phone,
    location: professional.location,
    skills: professional.skills.join(', '),
    hourlyRate: professional.hourlyRate
  });

  // Sample data
  const allAvailableProjects = [
    {
      id: 1,
      title: "E-commerce Website Development",
      description: "Need help building a React e-commerce site with Node.js backend",
      skills: ["React", "Node.js", "MongoDB", "Payment Integration"],
      postedBy: "Sarah Miller",
      postedDate: "2023-05-10",
      budget: "₹15,000 - ₹20,000"
    },
    {
      id: 2,
      title: "API Integration Project",
      description: "Looking for guidance on integrating third-party APIs into my application",
      skills: ["JavaScript", "API Development", "Authentication", "REST"],
      postedBy: "Michael Chen",
      postedDate: "2023-05-05",
      budget: "₹8,000 - ₹12,000"
    },
    {
      id: 3,
      title: "Task Management App",
      description: "Need mentorship in building a task management application with React and Firebase",
      skills: ["React", "Firebase", "State Management"],
      postedBy: "David Wilson",
      postedDate: "2023-05-15",
      budget: "₹10,000 - ₹15,000"
    },
    {
      id: 4,
      title: "Data Visualization Dashboard",
      description: "Seeking guidance on creating interactive charts and graphs with D3.js",
      skills: ["JavaScript", "D3.js", "Data Visualization"],
      postedBy: "Emma Thompson",
      postedDate: "2023-05-12",
      budget: "₹12,000 - ₹18,000"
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

  // All unique skills from available projects
  const allSkills = [...new Set(allAvailableProjects.flatMap(project => project.skills))];

  useEffect(() => {
    filterProjects();
    // Add entrance animations
    const elements = document.querySelectorAll('.animate-on-load');
    elements.forEach((el, index) => {
      el.style.animationDelay = `${index * 0.1}s`;
    });
  }, [searchQuery, skillFilters, dateFilter]);

  const filterProjects = () => {
    let results = [...allAvailableProjects];

    // Apply search query filter
    if (searchQuery) {
      results = results.filter(project =>
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.postedBy.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply skill filters
    if (skillFilters.length > 0) {
      results = results.filter(project =>
        skillFilters.every(filter => project.skills.includes(filter))
      );
    }

    // Apply date filter
    if (dateFilter !== 'all') {
      const now = new Date();
      const cutoffDate = new Date();
      
      if (dateFilter === 'week') {
        cutoffDate.setDate(now.getDate() - 7);
      } else if (dateFilter === 'month') {
        cutoffDate.setMonth(now.getMonth() - 1);
      }
      
      results = results.filter(project => {
        const projectDate = new Date(project.postedDate);
        return projectDate >= cutoffDate;
      });
    }

    setFilteredProjects(results);
  };

  const toggleSkillFilter = (skill) => {
    if (skillFilters.includes(skill)) {
      setSkillFilters(skillFilters.filter(s => s !== skill));
    } else {
      setSkillFilters([...skillFilters, skill]);
    }
  };

  const handleShowInterest = (project) => {
    setSelectedProject(project);
    setShowInterestModal(true);
  };

  const submitInterest = () => {
    // API call would go here
    setShowInterestModal(false);
    alert(`Interest shown for project: ${selectedProject.title}`);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setProfessional(prev => ({
      ...prev,
      ...editForm,
      skills: editForm.skills.split(',').map(skill => skill.trim())
    }));
    setIsEditing(false);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FiEye },
    { id: 'projects', label: 'Projects', icon: FiBriefcase },
    { id: 'skills', label: 'Skills', icon: FiAward },
    { id: 'earnings', label: 'Earnings', icon: FiDollarSign },
    { id: 'activity', label: 'Activity', icon: FiClock }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header with Navigation */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/professional/dashboard" className="text-2xl font-bold text-[#a7c957]">Experts Advice</Link>
          <div className="flex items-center space-x-4">
            <Link to="/professional/dashboard" className="text-gray-600 hover:text-[#a7c957] transition-colors">
              Dashboard
            </Link>
            <div className="w-8 h-8 rounded-full bg-[#a7c957] flex items-center justify-center text-white font-medium">
              {professional.name.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 animate-on-load" style={{ animation: 'fadeInUp 0.6s ease-out' }}>
          <div className="flex flex-col lg:flex-row items-start gap-8">
            {/* Profile Image */}
            <div className="relative group">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#a7c957] to-[#8db446] flex items-center justify-center text-white text-4xl font-bold shadow-lg group-hover:scale-105 transition-transform duration-300">
                {professional.name.split(' ').map(n => n[0]).join('')}
              </div>
              <button 
                className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-[#a7c957] hover:bg-[#a7c957] hover:text-white transition-colors"
                onClick={() => setIsEditing(true)}
              >
                <FiEdit size={16} />
              </button>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{professional.name}</h1>
                  <p className="text-xl text-[#a7c957] font-medium mb-3">{professional.role}</p>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">{professional.bio}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="font-medium">{availability}</span>
                  </div>
                  <button className="px-6 py-3 border-2 border-[#a7c957] text-[#a7c957] rounded-lg font-medium hover:bg-[#a7c957] hover:text-white transition-colors">
                    Edit Profile
                  </button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="flex items-center gap-3 text-gray-600">
                  <FiMail className="text-[#a7c957]" />
                  <span>{professional.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <FiPhone className="text-[#a7c957]" />
                  <span>{professional.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <FiMapPin className="text-[#a7c957]" />
                  <span>{professional.location}</span>
                </div>
              </div>

              {/* Key Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-[#a7c957]">{professional.rating}</p>
                  <p className="text-sm text-gray-600">Rating</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{professional.completedProjects}</p>
                  <p className="text-sm text-gray-600">Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{professional.activeProjects}</p>
                  <p className="text-sm text-gray-600">Active</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">{professional.hourlyRate}</p>
                  <p className="text-sm text-gray-600">Hourly Rate</p>
                </div>
              </div>

              {/* Skills */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Skills & Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {professional.skills.map((skill, index) => (
                    <span 
                      key={index} 
                      className="px-4 py-2 bg-gradient-to-r from-[#a7c957] to-[#8db446] text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-shadow"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Projects', value: professional.stats.totalProjects, icon: FiBriefcase, color: 'from-blue-500 to-blue-600' },
            { label: 'Completed', value: professional.stats.completedProjects, icon: FiCheckCircle, color: 'from-green-500 to-green-600' },
            { label: 'Active', value: professional.stats.activeProjects, icon: FiClock, color: 'from-yellow-500 to-yellow-600' },
            { label: 'Total Earnings', value: professional.stats.totalEarnings, icon: FiDollarSign, color: 'from-purple-500 to-purple-600' }
          ].map((stat, index) => (
            <div 
              key={stat.label}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow animate-on-load"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="text-white" size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[#a7c957] text-[#a7c957]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-[#a7c957] rounded-full"></div>
                        <span className="text-sm text-gray-600">Started new project "E-commerce Dashboard"</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Completed milestone for Task Management App</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Received 5-star rating from Emma</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <button className="w-full text-left p-3 bg-white rounded-lg hover:shadow-md transition-shadow flex items-center gap-3">
                        <FiEye className="text-[#a7c957]" />
                        <span>Browse Available Projects</span>
                      </button>
                      <button className="w-full text-left p-3 bg-white rounded-lg hover:shadow-md transition-shadow flex items-center gap-3">
                        <FiMessageSquare className="text-[#a7c957]" />
                        <span>View Messages</span>
                      </button>
                      <button className="w-full text-left p-3 bg-white rounded-lg hover:shadow-md transition-shadow flex items-center gap-3">
                        <FiTrendingUp className="text-[#a7c957]" />
                        <span>Update Availability</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Certifications */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Certifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {professional.certifications.map((cert, index) => (
                      <div key={index} className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow">
                        <FiAward className="text-[#a7c957] mx-auto mb-2" size={24} />
                        <p className="font-medium text-gray-900">{cert}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Portfolio Links */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolio Links</h3>
                  <div className="flex flex-wrap gap-3">
                    {professional.portfolioLinks.map((link, index) => (
                      <a
                        key={index}
                        href={`https://${link.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-[#a7c957] text-white rounded-lg hover:bg-[#8db446] transition-colors"
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-4 mb-6">
                  {['Available', 'Active', 'Completed'].map((status) => (
                    <button
                      key={status}
                      className="px-4 py-2 rounded-lg border border-gray-300 hover:border-[#a7c957] hover:text-[#a7c957] transition-colors"
                    >
                      {status} Projects
                    </button>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {professional.projects.available.map((project) => (
                    <div key={project.id} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-semibold text-gray-900">{project.title}</h4>
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                          Available
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {project.skills.map((skill, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                            {skill}
                          </span>
                        ))}
                      </div>
                      <p className="text-[#a7c957] font-medium mb-4">{project.budget}</p>
                      <p className="text-sm text-gray-500 mb-4">Posted by {project.postedBy}</p>
                      <button className="w-full px-3 py-2 bg-[#a7c957] text-white rounded-lg text-sm hover:bg-[#8db446] transition-colors">
                        Show Interest
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {professional.skills.map((skill, index) => (
                    <div key={index} className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#a7c957] to-[#8db446] rounded-full flex items-center justify-center mx-auto mb-4">
                        <FiAward className="text-white" size={24} />
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">{skill}</h4>
                      <div className="flex items-center justify-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <FiStar key={star} className="text-yellow-400" size={16} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Earnings Tab */}
            {activeTab === 'earnings' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-100">Total Earnings</p>
                        <p className="text-3xl font-bold">{professional.stats.totalEarnings}</p>
                      </div>
                      <FiDollarSign size={32} />
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100">This Month</p>
                        <p className="text-3xl font-bold">$3,200</p>
                      </div>
                      <FiTrendingUp size={32} />
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100">Hourly Rate</p>
                        <p className="text-3xl font-bold">{professional.hourlyRate}</p>
                      </div>
                      <FiClock size={32} />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Earnings</h3>
                  <div className="space-y-4">
                    {[
                      { project: "Weather Application", amount: "$600", date: "April 10, 2023" },
                      { project: "Portfolio Website", amount: "$450", date: "March 28, 2023" },
                      { project: "E-commerce Dashboard", amount: "$800", date: "March 15, 2023" }
                    ].map((earning, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{earning.project}</p>
                          <p className="text-sm text-gray-500">{earning.date}</p>
                        </div>
                        <p className="text-lg font-bold text-[#a7c957]">{earning.amount}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Activity Tab */}
            {activeTab === 'activity' && (
              <div className="space-y-6">
                <div className="space-y-4">
                  {[
                    { action: "Started new project", project: "E-commerce Dashboard", time: "2 hours ago", type: "start" },
                    { action: "Completed milestone", project: "Task Management App", time: "1 day ago", type: "complete" },
                    { action: "Received 5-star rating", project: "Weather App", time: "1 week ago", type: "rating" },
                    { action: "Updated availability", project: "Profile", time: "2 weeks ago", type: "update" }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        activity.type === 'start' ? 'bg-green-100 text-green-600' :
                        activity.type === 'complete' ? 'bg-blue-100 text-blue-600' :
                        activity.type === 'rating' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-purple-100 text-purple-600'
                      }`}>
                        {activity.type === 'start' ? <FiCheckCircle size={16} /> :
                         activity.type === 'complete' ? <FiAward size={16} /> :
                         activity.type === 'rating' ? <FiStar size={16} /> :
                         <FiEdit size={16} />}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{activity.action}</p>
                        <p className="text-sm text-gray-600">{activity.project}</p>
                      </div>
                      <span className="text-sm text-gray-500">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Edit Profile</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#a7c957] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                <textarea
                  value={editForm.bio}
                  onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#a7c957] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#a7c957] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(e) => setEditForm(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#a7c957] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hourly Rate</label>
                <input
                  type="text"
                  value={editForm.hourlyRate}
                  onChange={(e) => setEditForm(prev => ({ ...prev, hourlyRate: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#a7c957] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Skills (comma separated)</label>
                <input
                  type="text"
                  value={editForm.skills}
                  onChange={(e) => setEditForm(prev => ({ ...prev, skills: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#a7c957] focus:border-transparent"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-[#a7c957] text-white rounded-lg hover:bg-[#8db446] transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Show Interest Modal */}
      {showInterestModal && (
        <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Show Interest in Project</h3>
                <p className="text-sm text-gray-500 mb-2">You're about to show interest in:</p>
                <h4 className="text-md font-medium text-gray-900 mb-4">{selectedProject?.title}</h4>
                <div className="mb-4">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Initial Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-full sm:text-sm border border-gray-300 rounded-md"
                    placeholder="Briefly explain why you're a good fit for this project..."
                  ></textarea>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={submitInterest}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 text-base font-medium text-white sm:ml-3 sm:w-auto sm:text-sm"
                  style={{ backgroundColor: '#a7c957' }}
                >
                  Submit Interest
                </button>
                <button
                  type="button"
                  onClick={() => setShowInterestModal(false)}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-on-load {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default WorkingProfessional_Profile;