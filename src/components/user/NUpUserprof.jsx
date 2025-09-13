import React, { useState } from 'react';
import { FiSearch, FiBell, FiUser, FiChevronDown, FiPlus, FiCheckCircle, FiClock, FiBriefcase, FiMail, FiSettings, FiDollarSign, FiHelpCircle, FiLogOut, FiMenu, FiX, FiMessageSquare, FiAlertTriangle, FiChevronRight } from 'react-icons/fi';

const NUpUser = () => {
  const [viewingBidsForProject, setViewingBidsForProject] = useState(null);
  const [bids, setBids] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    skills: '',
    deadline: '',
    budget: ''
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeChat, setActiveChat] = useState({
    guideId: null,
    guideName: '',
    messages: []
  });
  const [message, setMessage] = useState('');
  const [complaintsTab, setComplaintsTab] = useState(false);
  const [complaintForm, setComplaintForm] = useState({
    subject: '',
    description: '',
    category: 'general'
  });
  const [expandedSections, setExpandedSections] = useState({
    open: false,
    active: false,
    past: false
  });
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedProjectForPayment, setSelectedProjectForPayment] = useState(null);
  const [paymentDetails, setPaymentDetails] = useState({
    amount: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [userIsAdmin] = useState(false);

  // Gradient colors based on #009F3D
  const primaryColor = '#009F3D';
  const primaryLight = '#00B84D';
  const primaryLighter = '#00D15D';
  const primaryLightest = '#E6F7EC';

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProjectForm(prev => ({ ...prev, [name]: value }));
  };

  const handleComplaintChange = (e) => {
    const { name, value } = e.target;
    setComplaintForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitProject = (e) => {
    e.preventDefault();
    alert(`Project "${projectForm.title}" submitted successfully!`);
    setProjectForm({ title: '', description: '', skills: '', deadline: '', budget: '' });
    setActiveTab('dashboard');
  };

  const handleSubmitComplaint = (e) => {
    e.preventDefault();
    alert(`Complaint submitted successfully! We'll get back to you soon.`);
    setComplaintForm({ subject: '', description: '', category: 'general' });
    setComplaintsTab(false);
  };

  const handleSendMessage = () => {
    if (message.trim() === '') return;
    const newMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setActiveChat(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage]
    }));
    setMessage('');
  };

  const handlePaymentInitiation = (project) => {
    setSelectedProjectForPayment(project);
    setPaymentDetails({
      amount: project.budget,
      cardNumber: '',
      expiry: '',
      cvv: '',
      name: ''
    });
    setShowPaymentModal(true);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setPaymentSuccess(true);
    }, 1500);
  };

  const startChat = (project) => {
    if (project.chat) {
      setActiveChat(project.chat);
    } else {
      setActiveChat({
        guideId: project.guideId || null,
        guideName: project.guide || 'Unknown Guide',
        messages: []
      });
    }
    setActiveTab('chat');
  };

  const handleViewBids = (projectId) => {
    setViewingBidsForProject(projectId);
    setBids(mockBids[projectId] || []);
  };

  const handleCloseBids = () => {
    setViewingBidsForProject(null);
    setBids([]);
  };

  const handleAcceptBid = (bidId) => {
    setBids(prevBids => 
      prevBids.map(bid => 
        bid.id === bidId 
          ? { ...bid, status: 'accepted' } 
          : { ...bid, status: 'rejected' }
      )
    );
    alert('Bid accepted! The professional will be notified.');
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

  const mockBids = {
    1: [
      {
        id: 101,
        professional: 'Alex Johnson',
        skills: 'React, Node.js, Chart.js',
        rating: 4.8,
        bidAmount: 14000,
        timeline: '2 weeks',
        proposal: 'I have extensive experience building dashboards and can deliver this within your timeline.',
        status: 'pending'
      },
      {
        id: 102,
        professional: 'Sarah Miller',
        skills: 'UI/UX, React, Data Visualization',
        rating: 4.9,
        bidAmount: 16000,
        timeline: '10 days',
        proposal: 'I can create a beautiful and functional dashboard with interactive charts.',
        status: 'pending'
      }
    ],
    2: [
      {
        id: 201,
        professional: 'David Chen',
        skills: 'HTML/CSS, JavaScript, GSAP',
        rating: 4.7,
        bidAmount: 7500,
        timeline: '1 week',
        proposal: 'I specialize in creative portfolio websites with smooth animations.',
        status: 'pending'
      }
    ]
  };

  const projects = {
    open: [
      { 
        id: 1, 
        title: 'E-commerce Dashboard', 
        status: 'waiting', 
        bids: 3,
        description: 'Need a comprehensive dashboard for e-commerce analytics',
        skills: 'React, Chart.js, Node.js',
        timeline: '2 weeks',
        budget: '15000',
        paymentStatus: 'unpaid',
        chat: {
          guideId: null,
          guideName: '',
          messages: []
        }
      },
      { 
        id: 2, 
        title: 'Portfolio Website', 
        status: 'waiting', 
        bids: 1,
        description: 'Modern portfolio website for creative professional',
        skills: 'HTML/CSS, JavaScript, GSAP',
        timeline: '1 week',
        budget: '8000',
        paymentStatus: 'unpaid',
        chat: {
          guideId: null,
          guideName: '',
          messages: []
        }
      }
    ],
    active: [
      { 
        id: 3, 
        title: 'Task Management App', 
        status: 'active', 
        progress: 45,
        guide: 'Rajesh Kumar',
        timeline: 'Apr 15 - May 30',
        budget: '25000',
        paymentStatus: 'paid',
        milestones: [
          { id: 1, title: 'UI Design', status: 'completed', date: 'Apr 20', feedback: 'Design approved!' },
          { id: 2, title: 'Backend API', status: 'in-progress', date: 'Apr 27', feedback: 'Working on authentication' },
          { id: 3, title: 'Testing', status: 'upcoming', date: 'May 10', feedback: '' }
        ],
        chat: {
          guideId: 101,
          guideName: 'Rajesh Kumar',
          messages: [
            { id: 1, text: 'Hi there! I\'ll be guiding you through this project.', sender: 'guide', time: '10:30 AM' },
            { id: 2, text: 'Great! Looking forward to working with you.', sender: 'user', time: '10:32 AM' },
            { id: 3, text: 'I\'ve reviewed the UI designs. They look good to proceed.', sender: 'guide', time: '11:45 AM' }
          ]
        }
      }
    ],
    past: [
      { 
        id: 4, 
        title: 'Weather App', 
        status: 'completed', 
        completedOn: '15 March 2024',
        guide: 'Priya Sharma',
        rating: 5,
        feedback: 'Excellent guidance throughout the project. Highly recommend!',
        budget: '12000',
        paymentStatus: 'paid',
        chat: {
          guideId: 102,
          guideName: 'Priya Sharma',
          messages: []
        }
      }
    ]
  };
  
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              className="md:hidden text-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
            <div className="text-2xl font-bold" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>ProGuidance</div>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              className="relative p-2 text-gray-600 hover:text-[#009F3D]"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
            >
              <FiBell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="relative">
              <button 
                className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-100"
                onClick={() => setProfileDropdown(!profileDropdown)}
              >
                <div className="w-8 h-8 rounded-full" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})`, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiUser size={16} />
                </div>
                <FiChevronDown size={16} />
              </button>

              {profileDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50">
                  <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#E6F7EC] w-full text-left">
                    <FiUser className="inline mr-2" /> My Profile
                  </button>
                  <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#E6F7EC] w-full text-left">
                    <FiSettings className="inline mr-2" /> Account Management
                  </button>
                  <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#E6F7EC] w-full text-left">
                    <FiDollarSign className="inline mr-2" /> Financial 
                  </button>
                  <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#E6F7EC] w-full text-left">
                    <FiHelpCircle className="inline mr-2" /> Help & Support
                  </button>
                  <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#E6F7EC] w-full text-left">
                    <FiLogOut className="inline mr-2" /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Notifications Dropdown */}
      {notificationsOpen && (
        <div className="fixed md:absolute right-4 top-16 md:top-14 w-full md:w-80 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
          <div className="px-4 py-2 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-medium">Notifications</h3>
            <button className="text-sm" style={{ color: primaryColor }}>Mark all as read</button>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.map(notification => (
              <div key={notification.id} className={`px-4 py-3 border-b border-gray-100 hover:bg-gray-50 ${!notification.read ? 'bg-[#E6F7EC]' : ''}`}>
                <p className="text-sm">{notification.text}</p>
                <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
              </div>
            ))}
          </div>
          <button className="w-full text-center py-2 text-sm hover:bg-gray-50" style={{ color: primaryColor }}>
            View all notifications
          </button>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            {paymentSuccess ? (
              <div className="text-center">
                <FiCheckCircle className="mx-auto text-5xl text-green-500 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Payment Successful!</h3>
                <p className="mb-4">Your payment of ₹{selectedProjectForPayment?.budget} has been processed successfully.</p>
                <button
                  onClick={() => {
                    setShowPaymentModal(false);
                    setPaymentSuccess(false);
                    setSelectedProjectForPayment(null);
                  }}
                  className="w-full py-2 px-4 rounded-md hover:opacity-90 transition-opacity text-white"
                  style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` }}
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold">Make Payment</h3>
                  <button onClick={() => setShowPaymentModal(false)}>
                    <FiX className="text-gray-500 hover:text-gray-700" />
                  </button>
                </div>
                
                <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span>Project:</span>
                    <span className="font-medium">{selectedProjectForPayment?.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Amount:</span>
                    <span className="font-medium">₹{selectedProjectForPayment?.budget}</span>
                  </div>
                </div>

                <form onSubmit={handlePaymentSubmit}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                      <input
                        type="text"
                        value={paymentDetails.cardNumber}
                        onChange={(e) => setPaymentDetails({...paymentDetails, cardNumber: e.target.value})}
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#009F3D] focus:border-transparent"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                        <input
                          type="text"
                          value={paymentDetails.expiry}
                          onChange={(e) => setPaymentDetails({...paymentDetails, expiry: e.target.value})}
                          placeholder="MM/YY"
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#009F3D] focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                        <input
                          type="text"
                          value={paymentDetails.cvv}
                          onChange={(e) => setPaymentDetails({...paymentDetails, cvv: e.target.value})}
                          placeholder="123"
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#009F3D] focus:border-transparent"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name on Card</label>
                      <input
                        type="text"
                        value={paymentDetails.name}
                        onChange={(e) => setPaymentDetails({...paymentDetails, name: e.target.value})}
                        placeholder="John Doe"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#009F3D] focus:border-transparent"
                        required
                      />
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full py-3 px-4 rounded-md hover:opacity-90 transition-opacity font-medium text-white"
                        style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` }}
                      >
                        Pay ₹{selectedProjectForPayment?.budget}
                      </button>
                    </div>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Desktop Navigation */}
        <div className="hidden md:flex mb-6 bg-white rounded-lg shadow p-1">
          <nav className="flex space-x-1">
            <button 
              className={`px-4 py-2 rounded-lg ${activeTab === 'dashboard' ? 'text-white' : 'hover:bg-gray-100'}`}
              style={activeTab === 'dashboard' ? { background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` } : {}}
              onClick={() => setActiveTab('dashboard')}
            >
              Dashboard
            </button>
            <button 
              className={`px-4 py-2 rounded-lg ${activeTab === 'professionals' ? 'text-white' : 'hover:bg-gray-100'}`}
              style={activeTab === 'professionals' ? { background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` } : {}}
              onClick={() => setActiveTab('professionals')}
            >
              Find Professionals
            </button>
            <button 
              className={`px-4 py-2 rounded-lg ${activeTab === 'notifications' ? 'text-white' : 'hover:bg-gray-100'}`}
              style={activeTab === 'notifications' ? { background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` } : {}}
              onClick={() => setActiveTab('notifications')}
            >
              Notifications
            </button>
          </nav>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mb-6 bg-white rounded-lg shadow p-4">
            <nav className="flex flex-col space-y-2">
              <button 
                className={`px-4 py-2 rounded-lg text-left ${activeTab === 'dashboard' ? 'text-white' : 'hover:bg-gray-100'}`}
                style={activeTab === 'dashboard' ? { background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` } : {}}
                onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }}
              >
                Dashboard
              </button>
              <button 
                className={`px-4 py-2 rounded-lg text-left ${activeTab === 'professionals' ? 'text-white' : 'hover:bg-gray-100'}`}
                style={activeTab === 'professionals' ? { background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` } : {}}
                onClick={() => { setActiveTab('professionals'); setMobileMenuOpen(false); }}
              >
                Find Professionals
              </button>
              <button 
                className={`px-4 py-2 rounded-lg text-left ${activeTab === 'notifications' ? 'text-white' : 'hover:bg-gray-100'}`}
                style={activeTab === 'notifications' ? { background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` } : {}}
                onClick={() => { setActiveTab('notifications'); setMobileMenuOpen(false); }}
              >
                Notifications
              </button>
            </nav>
          </div>
        )}

        {/* Dashboard Content */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Open Projects</p>
                    <p className="text-2xl font-bold mt-1">{projects.open.length}</p>
                  </div>
                  <div className="p-3 rounded-full bg-[#E6F7EC] text-[#009F3D]">
                    <FiBriefcase size={20} />
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Active Projects</p>
                    <p className="text-2xl font-bold mt-1">{projects.active.length}</p>
                  </div>
                  <div className="p-3 rounded-full bg-[#E6F7EC] text-[#009F3D]">
                    <FiClock size={20} />
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Past Projects</p>
                    <p className="text-2xl font-bold mt-1">{projects.past.length}</p>
                  </div>
                  <div className="p-3 rounded-full bg-[#E6F7EC] text-[#009F3D]">
                    <FiCheckCircle size={20} />
                  </div>
                </div>
              </div>
            </div>

            {/* Post a Project */}
            {activeTab === 'post' && (
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 max-w-3xl mx-auto">
                <h2 className="text-xl font-semibold mb-6">Post a Project Brief</h2>
                
                <form onSubmit={handleSubmitProject}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Project Title</label>
                      <input
                        type="text"
                        name="title"
                        value={projectForm.title}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#009F3D] focus:border-transparent"
                        placeholder="e.g., Website Redesign for E-commerce"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea
                        name="description"
                        value={projectForm.description}
                        onChange={handleInputChange}
                        rows={5}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#009F3D] focus:border-transparent"
                        placeholder="Describe your project in detail..."
                        required
                      ></textarea>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Required Skills</label>
                      <input
                        type="text"
                        name="skills"
                        value={projectForm.skills}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#009F3D] focus:border-transparent"
                        placeholder="e.g., UI/UX Design, React, Node.js"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Budget (₹)</label>
                      <input
                        type="number"
                        name="budget"
                        value={projectForm.budget}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#009F3D] focus:border-transparent"
                        placeholder="e.g., 15000"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Timeline</label>
                      <input
                        type="text"
                        name="deadline"
                        value={projectForm.deadline}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#009F3D] focus:border-transparent"
                        placeholder="e.g., 2 weeks, 1 month"
                        required
                      />
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full bg-[#009F3D] text-white py-3 px-4 rounded-md hover:bg-[#008a35] transition-colors font-medium"
                      >
                        Post Project Brief
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Open Projects */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleSection('open')}>
                <h2 className="text-xl font-semibold">Open Projects ({projects.open.length})</h2>
                <FiChevronDown className={`transition-transform ${expandedSections.open ? 'transform rotate-180' : ''}`} />
              </div>
              
              {expandedSections.open && (
                projects.open.length > 0 ? (
                  <div className="space-y-4 mt-4">
                    {projects.open.map(project => (
                      <div key={project.id} className="p-4 border border-gray-200 rounded-lg hover:border-[#009F3D] transition-colors">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="font-medium">{project.title}</h3>
                          <div className="flex items-center">
                            <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
                              Waiting for Guide
                            </span>
                            {project.paymentStatus === 'paid' ? (
                              <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800 ml-2">
                                Payment Done
                              </span>
                            ) : (
                              <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-800 ml-2">
                                Payment Pending
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{project.description}</p>
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm text-gray-600">Bids: {project.bids}</p>
                            <p className="text-xs text-gray-500">Budget: ₹{project.budget}</p>
                          </div>
                          <button 
                            className="text-sm hover:underline"
                            style={{ color: primaryColor }}
                            onClick={() => {
                              if (project.paymentStatus === 'unpaid') {
                                handlePaymentInitiation(project);
                              } else {
                                // View bids functionality
                              }
                            }}
                          >
                            {project.paymentStatus === 'unpaid' ? 'Make Payment' : 'View Bids'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>You don't have any open projects right now.</p>
                    <button 
                      className="mt-4 hover:underline"
                      style={{ color: primaryColor }}
                      onClick={() => setActiveTab('post')}
                    >
                      Post a new project to get started
                    </button>
                  </div>
                )
              )}
            </div>

            {/* Active Projects */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleSection('active')}>
                <h2 className="text-xl font-semibold">Active Projects ({projects.active.length})</h2>
                <FiChevronDown className={`transition-transform ${expandedSections.active ? 'transform rotate-180' : ''}`} />
              </div>
              
              {expandedSections.active && (
                projects.active.length > 0 ? (
                  <div className="space-y-4 mt-4">
                    {projects.active.map(project => (
                      <div key={project.id} className="p-4 border border-gray-200 rounded-lg hover:border-[#009F3D] transition-colors">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="font-medium">{project.title}</h3>
                          <div className="flex items-center">
                            <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                              In Progress
                            </span>
                            {project.paymentStatus === 'paid' && (
                              <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800 ml-2">
                                Payment Done
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600 mb-2">
                          <span>Guide: {project.guide}</span>
                          <span>Budget: ₹{project.budget}</span>
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="mb-4">
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div 
                              className="h-2.5 rounded-full" 
                              style={{ 
                                width: `${project.progress}%`,
                                background: `linear-gradient(90deg, ${primaryColor}, ${primaryLight})`
                              }}
                            ></div>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">{project.progress}% complete</p>
                        </div>

                        {/* Milestones */}
                        <div className="space-y-3">
                          <h4 className="font-medium text-sm">Milestones</h4>
                          {project.milestones.map(milestone => (
                            <div 
                              key={milestone.id} 
                              className={`p-3 border rounded-lg ${
                                milestone.status === 'completed' ? 'border-green-200 bg-green-50' :
                                milestone.status === 'in-progress' ? 'border-blue-200 bg-blue-50' :
                                'border-gray-200'
                              }`}
                            >
                              <div className="flex justify-between items-center">
                                <div>
                                  <p className="font-medium text-sm">{milestone.title}</p>
                                  <p className="text-xs text-gray-600">{milestone.date}</p>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full ${
                                  milestone.status === 'completed' ? 'bg-green-100 text-green-800' :
                                  milestone.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                  {milestone.status.replace('-', ' ')}
                                </span>
                              </div>
                              {milestone.feedback && (
                                <div className="mt-2 p-2 bg-white rounded border border-gray-100">
                                  <p className="text-xs text-gray-700"><span className="font-medium">Feedback:</span> {milestone.feedback}</p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex space-x-3 mt-4">
                          <button 
                            className="flex-1 py-2 px-4 rounded-md hover:opacity-90 transition-opacity text-white"
                            style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` }}
                            onClick={() => startChat(project)}
                          >
                            <FiMessageSquare className="inline mr-2" /> Chat
                          </button>
                          <button className="flex-1 border py-2 px-4 rounded-md hover:bg-[#E6F7EC] transition-colors" style={{ borderColor: primaryColor, color: primaryColor }}>
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>You don't have any active projects right now.</p>
                  </div>
                )
              )}
            </div>

            {/* Past Projects */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleSection('past')}>
                <h2 className="text-xl font-semibold">Past Projects ({projects.past.length})</h2>
                <FiChevronDown className={`transition-transform ${expandedSections.past ? 'transform rotate-180' : ''}`} />
              </div>
              
              {expandedSections.past && (
                projects.past.length > 0 ? (
                  <div className="space-y-4 mt-4">
                    {projects.past.map(project => (
                      <div key={project.id} className="p-4 border border-gray-200 rounded-lg hover:border-[#009F3D] transition-colors">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="font-medium">{project.title}</h3>
                          <div className="flex items-center">
                            <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">
                              Completed
                            </span>
                            {project.paymentStatus === 'paid' && (
                              <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800 ml-2">
                                Payment Done
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600 mb-2">
                          <span>Guide: {project.guide}</span>
                          <span>Budget: ₹{project.budget}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600 mb-2">
                          <span className="mr-2">Rating:</span>
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className={`w-4 h-4 ${i < project.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        {project.feedback && (
                                                  <div className="mt-2 p-2 bg-gray-50 rounded border border-gray-100">
                          <p className="text-sm text-gray-700"><span className="font-medium">Your Feedback:</span> {project.feedback}</p>
                        </div>
                        )}
                        <button className="mt-3 text-sm hover:underline" style={{ color: primaryColor }}>
                          View Details
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>You haven't completed any projects yet.</p>
                  </div>
                )
              )}
            </div>

            {/* Admin Payment Controls */}
            {userIsAdmin && (
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mt-6">
                <h2 className="text-xl font-semibold mb-4">Payment Administration</h2>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {[...projects.open, ...projects.active].map(project => (
                        <tr key={project.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="font-medium">{project.title}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">User Name</td>
                          <td className="px-6 py-4 whitespace-nowrap">₹{project.budget}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {project.paymentStatus === 'paid' ? (
                              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Paid</span>
                            ) : (
                              <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">Pending</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {project.paymentStatus === 'paid' ? (
                              <button 
                                className="text-sm hover:underline" 
                                style={{ color: primaryColor }}
                                onClick={() => alert(`Funds released to professional for project: ${project.title}`)}
                              >
                                Release Funds
                              </button>
                            ) : (
                              <button className="text-sm text-gray-500 cursor-not-allowed" disabled>
                                Awaiting Payment
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Find Professionals */}
        {activeTab === 'professionals' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold mb-4">Find Working Professionals</h2>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by skills, name, or expertise..."
                  className="w-full py-3 px-4 pl-12 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#009F3D] focus:border-transparent"
                />
                <FiSearch className="absolute left-4 top-4 text-gray-400" />
                <button 
                  className="absolute right-2 top-2 py-1 px-4 rounded-md hover:opacity-90 transition-opacity text-white"
                  style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` }}
                >
                  Search
                </button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Available Professionals</h2>
                <div className="flex space-x-2">
                  <button className="text-sm px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-50">All</button>
                  <button className="text-sm px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-50">Top Rated</button>
                  <button className="text-sm px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-50">New</button>
                </div>
              </div>

              <div className="space-y-4">
                {professionals.map(pro => (
                  <div key={pro.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-[#009F3D] transition-colors">
                    <div className="flex items-center space-x-4 mb-3 md:mb-0">
                      <div className="w-12 h-12 rounded-full bg-[#E6F7EC] flex items-center justify-center" style={{ color: primaryColor }}>
                        <FiUser size={20} />
                      </div>
                      <div>
                        <h3 className="font-medium">{pro.name}</h3>
                        <p className="text-sm text-gray-500">{pro.skills}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-500">Rating</p>
                        <p className="font-medium">{pro.rating}/5</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500">Projects</p>
                        <p className="font-medium">{pro.projects}+</p>
                      </div>
                      <button 
                        className="py-2 px-4 rounded-md hover:opacity-90 transition-opacity text-white whitespace-nowrap"
                        style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` }}
                        onClick={() => {
                          alert(`Request sent to ${pro.name}`);
                        }}
                      >
                        Request Guidance
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-center">
                <button 
                  className="border py-2 px-6 rounded-md hover:bg-[#E6F7EC] transition-colors"
                  style={{ borderColor: primaryColor, color: primaryColor }}
                >
                  Load More
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notifications */}
        {activeTab === 'notifications' && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Notifications</h2>
              <button className="text-sm hover:underline" style={{ color: primaryColor }}>Mark all as read</button>
            </div>

            <div className="space-y-4">
              {notifications.map(notification => (
                <div 
                  key={notification.id} 
                  className={`p-4 rounded-lg border ${!notification.read ? `border-[#009F3D] bg-[#E6F7EC]` : 'border-gray-200'}`}
                >
                  <div className="flex justify-between">
                    <p>{notification.text}</p>
                    <span className="text-xs text-gray-500 whitespace-nowrap ml-2">{notification.time}</span>
                  </div>
                  {!notification.read && (
                    <button className="mt-2 text-sm hover:underline" style={{ color: primaryColor }}>View details</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Chat Interface */}
        {activeTab === 'chat' && activeChat && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center mb-6">
              <button 
                className="mr-4 text-gray-600 hover:text-[#009F3D]"
                onClick={() => setActiveTab('dashboard')}
              >
                <FiChevronDown size={20} className="transform rotate-90" />
              </button>
              <div className="w-10 h-10 rounded-full bg-[#E6F7EC] flex items-center justify-center" style={{ color: primaryColor }}>
                <FiUser size={20} />
              </div>
              <div className="ml-3">
                <h2 className="font-medium">{activeChat.guideName}</h2>
                <p className="text-xs text-gray-500">Online</p>
              </div>
            </div>

            <div className="border rounded-lg h-96 mb-4 p-4 overflow-y-auto">
              <div className="space-y-4">
                {activeChat.messages.map(msg => (
                  <div 
                    key={msg.id} 
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div 
                      className={`max-w-xs md:max-w-md rounded-lg p-3 ${
                        msg.sender === 'user' 
                          ? 'text-white rounded-br-none'
                          : 'bg-gray-100 text-gray-800 rounded-bl-none'
                      }`}
                      style={msg.sender === 'user' ? { background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` } : {}}
                    >
                      <p>{msg.text}</p>
                      <p className={`text-xs mt-1 ${
                        msg.sender === 'user' ? 'text-white/70' : 'text-gray-500'
                      }`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 py-2 px-4 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#009F3D] focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button
                onClick={handleSendMessage}
                className="py-2 px-4 rounded-r-lg hover:opacity-90 transition-opacity text-white"
                style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryLight})` }}
              >
                Send
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default NUpUser;