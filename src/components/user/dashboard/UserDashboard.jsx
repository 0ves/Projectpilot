import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiBell, FiUser, FiChevronDown, FiPlus, FiCheckCircle, FiClock, FiBriefcase, FiMail, FiSettings, FiDollarSign, FiHelpCircle, FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import Header from '../../common/Header';
import Sidebar from '../../common/Sidebar';
import Card from '../../common/Card';
import Button from '../../common/Button';
import Modal from '../../common/Modal';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    skills: '',
    deadline: ''
  });

  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProjectForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitProject = (e) => {
    e.preventDefault();
    alert(`Project "${projectForm.title}" submitted successfully!`);
    setProjectForm({ title: '', description: '', skills: '', deadline: '' });
    setProjectModalOpen(false);
    setActiveTab('dashboard');
  };

  // Mock data
  const notifications = [
    { id: 1, text: 'John accepted your project request', time: '2 mins ago', read: false },
    { id: 2, text: 'New message from Sarah', time: '1 hour ago', read: true },
    { id: 3, text: 'Your project brief was viewed 5 times', time: '3 hours ago', read: true },
  ];

  const professionals = [
    { id: 1, name: 'Alex Johnson', skills: 'UI/UX, React', rating: 4.8, projects: 42 },
    { id: 2, name: 'Sarah Miller', skills: 'Product Design, Figma', rating: 4.9, projects: 37 },
    { id: 3, name: 'David Chen', skills: 'Fullstack Development', rating: 4.7, projects: 58 },
  ];

  const projects = [
    { id: 1, title: 'Website Redesign', status: 'active', progress: 65 },
    { id: 2, title: 'Mobile App Development', status: 'ongoing', progress: 30 },
    { id: 3, title: 'Brand Identity', status: 'completed', progress: 100 },
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-[#a7c957]/10">
              <FiBriefcase className="w-6 h-6 text-[#a7c957]" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Projects</p>
              <p className="text-2xl font-semibold text-gray-900">3</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100">
              <FiClock className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">In Progress</p>
              <p className="text-2xl font-semibold text-gray-900">2</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100">
              <FiCheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Completed</p>
              <p className="text-2xl font-semibold text-gray-900">1</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Projects */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Recent Projects</h3>
          <Button onClick={() => setProjectModalOpen(true)}>
            <FiPlus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">{project.title}</h4>
                <p className="text-sm text-gray-500">Status: {project.status}</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{project.progress}%</p>
                  <p className="text-xs text-gray-500">Complete</p>
                </div>
                <div className="w-16 h-2 bg-gray-200 rounded-full">
                  <div 
                    className="h-2 bg-[#a7c957] rounded-full" 
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recommended Professionals */}
      <Card>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recommended Professionals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {professionals.map((professional) => (
            <div key={professional.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[#a7c957] rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">{professional.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{professional.name}</h4>
                  <p className="text-sm text-gray-500">{professional.skills}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm text-gray-600 ml-1">{professional.rating}</span>
                </div>
                <Button size="small" variant="outline">
                  Contact
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderSearch = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Find Professionals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {professionals.map((professional) => (
            <div key={professional.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-[#a7c957] rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">{professional.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{professional.name}</h4>
                  <p className="text-sm text-gray-500">{professional.skills}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm text-gray-600 ml-1">{professional.rating}</span>
                  <span className="text-sm text-gray-500 ml-2">({professional.projects} projects)</span>
                </div>
              </div>
              <Button className="w-full">
                View Profile
              </Button>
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
      case 'search':
        return renderSearch();
      case 'post-project':
        setProjectModalOpen(true);
        return renderDashboard();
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
              <Link to="/professional/dashboard" className="text-gray-600 hover:text-[#a7c957] transition-colors">Professional Dashboard</Link>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            User Dashboard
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
            navigate('/user/payment');
          } else if (action === 'profile') {
            navigate('/user/profile');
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
            {notifications.map(notification => (
              <div key={notification.id} className={`px-4 py-3 border-b border-gray-100 hover:bg-gray-50 ${!notification.read ? 'bg-[#a7c957]/10' : ''}`}>
                <p className="text-sm">{notification.text}</p>
                <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
              </div>
            ))}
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
              userType="user"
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

      {/* Project Modal */}
      <Modal
        isOpen={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        title="Post New Project"
        size="large"
      >
        <form onSubmit={handleSubmitProject} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Project Title
            </label>
            <input
              type="text"
              name="title"
              id="title"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#a7c957] focus:border-[#a7c957]"
              value={projectForm.title}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Project Description
            </label>
            <textarea
              name="description"
              id="description"
              rows="4"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#a7c957] focus:border-[#a7c957]"
              value={projectForm.description}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <label htmlFor="skills" className="block text-sm font-medium text-gray-700">
              Required Skills
            </label>
            <input
              type="text"
              name="skills"
              id="skills"
              placeholder="e.g., React, Node.js, UI/UX Design"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#a7c957] focus:border-[#a7c957]"
              value={projectForm.skills}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <label htmlFor="deadline" className="block text-sm font-medium text-gray-700">
              Deadline
            </label>
            <input
              type="date"
              name="deadline"
              id="deadline"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#a7c957] focus:border-[#a7c957]"
              value={projectForm.deadline}
              onChange={handleInputChange}
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setProjectModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Post Project
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default UserDashboard;

