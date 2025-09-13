import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import 'animate.css';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { Toaster } from 'react-hot-toast';

// Import all components
import UserTypeSelection from './components/auth/UserTypeSelection';
import UserRegistration from './components/auth/UserRegistration';
import ProfessionalRegistration from './components/auth/ProfessionalRegistration';
import Login from './components/auth/Login';
import ProtectedRoute from './components/auth/ProtectedRoute';

import WorkingProf_Profile from './components/professional/profile/WorkingProf_Profile';

import NUpUserprof from './components/user/NUpUserprof';

import AboutPage from './components/AboutPage.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import Contact from './components/Contact.jsx';
import NotificationPage from './components/NotificationPage.jsx';
import PaymentSystem from './components/payment/PaymentSystem';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Move testimonials array before first useEffect
  const testimonials = [
    // {
    //   name: "Sarah Johnson",
    //   role: "Marketing Director",
    //   quote: "Experts Advice connected me with an amazing marketing strategist who helped us revamp our entire campaign. The results were beyond expectations!",
    //   stars: 5
    // },
    // {
    //   name: "John Doe",
    //   role: "CEO",
    //   quote: "The platform made managing projects seamless. We saw a 30% increase in efficiency across our teams.",
    //   stars: 5
    // },
    // {
    //   name: "Jane Smith",
    //   role: "Product Manager",
    //   quote: "A game-changer in project management. I can't imagine working without it now!",
    //   stars: 4
    // }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const styles = `
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-15px); }
      }

      @keyframes slide-in-left {
        0% { transform: translateX(-50%); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
      }

      @keyframes slide-in-right {
        0% { transform: translateX(50%); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
      }
    `;
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
  }, []);

  // Landing page component
  const LandingPage = () => (
    <div className="bg-gray-50 overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between h-16 md:h-20 items-center">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-2xl font-bold text-green-600">Expert Advice</span>
              </div>
              <div className="hidden md:ml-10 md:flex md:space-x-8">
                <Link to="/" className="text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-green-600 text-sm font-medium">Home</Link>
                <Link to="/about" className="text-gray-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-gray-300 text-sm font-medium">About</Link>
                <Link to="/services" className="text-gray-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-gray-300 text-sm font-medium">Services</Link>
                <a href="#" className="text-gray-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-gray-300 text-sm font-medium">Experts</a>
                <a href="#" className="text-gray-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-gray-300 text-sm font-medium">Contact</a>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <Link to="/auth" className="text-gray-600 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Login</Link>
              <Link to="/auth" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-300 hover:scale-105">Sign Up</Link>
            </div>
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                type="button" 
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-600"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
              <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Home</Link>
              <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">About</Link>
              <Link to="/services" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Services</Link>
              <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Experts</a>
              <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Contact</a>
              <div className="pt-4 pb-3 border-t border-gray-200">
                <div className="flex items-center px-5 space-x-4">
                  <Link to="/auth" className="w-full flex justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-green-600 bg-white hover:bg-gray-50">
                    Login
                  </Link>
                  <Link to="/auth" className="w-full flex justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700">
                    Sign up
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-28 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Text Section */}
            <div className="text-center lg:text-left mb-10 lg:mb-0">
              <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                Don’t guess, get guided.
 <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">Expert Advice helps you move with confidence.</span>
              </h1>
              <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0">
                Connect with industry experts to guide your projects to success while allowing professionals to monetize their expertise.
              </p>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start">
                <Link to="/auth" className="bg-gradient-to-r from-green-600 to-green-800 text-white px-6 py-3 rounded-lg font-medium text-center shadow-lg hover:shadow-xl transition duration-300 hover:scale-105 w-full sm:w-auto">
                  Get Started
                </Link>
                <a href="#features" className="border-2 border-green-600 text-green-600 px-6 py-3 rounded-lg font-medium text-center hover:bg-green-600 hover:text-white transition duration-300 w-full sm:w-auto">
                  Learn More
                </a>
              </div>
            </div>

            {/* Image Section */}
            <div className="relative flex justify-center items-center">
              <div className="relative w-full max-w-md lg:max-w-none mx-auto">
                <img 
                  src="https://placehold.co/600x500" 
                  alt="Hero illustration" 
                  className="rounded-xl shadow-2xl w-full h-auto"
                />
                
                {/* Fast Results */}
                <div className="absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-6 bg-white p-2 sm:p-3 rounded-lg shadow-lg z-10 w-40 sm:w-auto">
                  <div className="flex items-center">
                    <div className="bg-green-600 p-1 sm:p-2 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div className="ml-2 sm:ml-3">
                      <p className="text-xs sm:text-sm font-medium text-gray-900">Fast Results</p>
                      <p className="text-[10px] xs:text-xs text-gray-500">90% success rate</p>
                    </div>
                  </div>
                </div>

                {/* Earn Money */}
                <div className="absolute -top-4 -right-2 sm:-top-6 sm:-right-6 bg-white p-2 sm:p-3 rounded-lg shadow-lg z-10 w-40 sm:w-auto">
                  <div className="flex items-center">
                    <div className="bg-green-600 p-1 sm:p-2 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="ml-2 sm:ml-3">
                      <p className="text-xs sm:text-sm font-medium text-gray-900">Earn Money</p>
                      <p className="text-[10px] xs:text-xs text-gray-500">Share your expertise</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-20 bg-white px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-base text-green-600 font-semibold tracking-wide">Features</h2>
            <h3 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
              Why Choose Experts Advice
            </h3>
          </div>
          
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: 'lightning', title: 'Fast Matching', description: 'Our AI-powered system quickly matches you with the most suitable professionals for your specific needs.' },
              { icon: 'lock', title: 'Secure Payments', description: 'Milestone-based payments ensure security for both clients and professionals throughout the project.' },
              { icon: 'shield-check', title: 'Quality Assurance', description: 'Rigorous vetting process ensures only qualified professionals with proven expertise join our platform.' },
              { icon: 'calendar', title: 'Flexible Scheduling', description: 'Book consultations and sessions at times that work for you, across different time zones.' },
              { icon: 'academic-cap', title: 'Diverse Expertise', description: 'Access professionals from various industries and specialties all in one place.' },
              { icon: 'check-circle', title: 'Satisfaction Guarantee', description: 'We stand behind every project with our satisfaction guarantee policy.' }
            ].map((feature, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow">
                <div className="bg-green-600 p-3 rounded-lg inline-block">
                  {feature.icon === 'lightning' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  )}
                  {feature.icon === 'lock' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  )}
                  {feature.icon === 'shield-check' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  )}
                  {feature.icon === 'calendar' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  )}
                  {feature.icon === 'academic-cap' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm-4 6v-7.5l4-2.222" />
                    </svg>
                  )}
                  {feature.icon === 'check-circle' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <h4 className="mt-4 text-lg font-medium">{feature.title}</h4>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {/* <section className="py-16 sm:py-20 bg-gray-50 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <h2 className="text-base text-green-600 font-semibold tracking-wide">Testimonials</h2>
            <h3 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
              What Our Clients Say
            </h3>
          </div>
          
          <div className="mt-12">
            <Carousel
              showArrows={true}
              infiniteLoop={true}
              showThumbs={false}
              autoPlay={true}
              interval={5000}
              className="w-full"
            >
              {testimonials.map((testimonial, i) => (
                <div key={i} className="px-4 py-8">
                  <div className="bg-white p-8 rounded-xl shadow-lg">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <img 
                          className="h-12 w-12 rounded-full" 
                          src={`https://i.pravatar.cc/150?img=${i + 1}`} 
                          alt={testimonial.name}
                        />
                      </div>
                      <div className="ml-4">
                        <div className="text-lg font-medium">{testimonial.name}</div>
                        <div className="text-green-600">{testimonial.role}</div>
                      </div>
                    </div>
                    <p className="mt-4 text-gray-600 italic">"{testimonial.quote}"</p>
                    <div className="mt-4 flex">
                      {[...Array(testimonial.stars)].map((_, i) => (
                        <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="lg:flex lg:items-center lg:justify-between">
            <div className="lg:w-1/2 lg:pr-12">
              <h2 className="text-3xl font-bold sm:text-4xl">
                Ready to get started?
              </h2>
              <p className="mt-4 text-lg text-green-100">
                Join thousands of professionals and businesses using Experts Advice to achieve their goals.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/auth"
                  className="bg-white text-green-700 px-6 py-3 rounded-lg font-medium text-center hover:bg-gray-100 transition-colors"
                >
                  Sign up for free
                </Link>
                <Link
                  to="/contact"
                  className="border-2 border-white text-white px-6 py-3 rounded-lg font-medium text-center hover:bg-white hover:bg-opacity-10 transition-colors"
                >
                  Contact sales
                </Link>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 lg:w-1/2">
              <img
                src="https://placehold.co/600x400"
                alt="CTA illustration"
                className="rounded-lg shadow-2xl w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <h3 className="text-xl font-bold">Experts Advice</h3>
              <p className="mt-4 text-gray-400">
                Empowering professionals and businesses to achieve their goals through expert collaboration.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider">Company</h4>
              <ul className="mt-4 space-y-2">
                <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
                <li><Link to="/careers" className="text-gray-400 hover:text-white">Careers</Link></li>
                <li><Link to="/blog" className="text-gray-400 hover:text-white">Blog</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider">Support</h4>
              <ul className="mt-4 space-y-2">
                <li><Link to="/help" className="text-gray-400 hover:text-white">Help Center</Link></li>
                <li><Link to="/terms" className="text-gray-400 hover:text-white">Terms of Service</Link></li>
                <li><Link to="/privacy" className="text-gray-400 hover:text-white">Privacy Policy</Link></li>
                <li><Link to="/cookies" className="text-gray-400 hover:text-white">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Experts Advice. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Facebook</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.75 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Twitter</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">LinkedIn</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Instagram</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.25c-2.49 0-4.5 2.01-4.5 4.5s2.01 4.5 4.5 4.5 4.5-2.01 4.5-4.5-2.01-4.5-4.5-4.5zm0 1.5c-1.37 0-2.5.62-2.5 1.37s.62 1.37 2.5 1.37 2.5-.62 2.5-1.37-.62-1.37-2.5-1.37zm7.5 3.75a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );

  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        {/* Landing Page Route */}
        <Route path="/" element={<LandingPage />} />
      
      {/* Authentication Routes */}
      <Route path="/auth" element={<UserTypeSelection />} />
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/user-registration" element={<UserRegistration />} />
      <Route path="/auth/professional-registration" element={<ProfessionalRegistration />} />
      
      {/* User Dashboard Routes */}
      {/* <Route path="/user/dashboard" element={
        <ProtectedRoute requiredUserType="user">
          <UserDashboard/>
        </ProtectedRoute>
      } /> */}
      {/* <Route path="/user/profile" element={
        <ProtectedRoute requiredUserType="user">
          <UserProfilePage />
        </ProtectedRoute>
      } /> */}
      {/* <Route path="/user/up" element={
        <ProtectedRoute requiredUserType="user">
          <UpUser />
        </ProtectedRoute>
      } /> */}
      {/* <Route path="/user/updated" element={
        <ProtectedRoute requiredUserType="user">
          <UpdatedUser />
        </ProtectedRoute>
      } /> */}
      {/* <Route path="/user/nup" element={
        <ProtectedRoute requiredUserType="user">
          <NUpUserprof />
        </ProtectedRoute>
      } /> */}
      {/* <Route path="/user/legacy" element={
        <ProtectedRoute requiredUserType="user">
          <USer />
        </ProtectedRoute>
      } /> */}
      
      {/* Professional Dashboard Routes */}
      {/* <Route path="/professional/dashboard" element={
        <ProtectedRoute requiredUserType="professional">
          <ProfessionalDashboard />
        </ProtectedRoute>
      } /> */}
      {/* <Route path="/professional/profile" element={
        <ProtectedRoute requiredUserType="professional">
          <WorkingProf_Profile />
        </ProtectedRoute>
      } /> */}
      {/* <Route path="/professional/registration" element={
        <ProtectedRoute requiredUserType="professional">
          <WFRegistration />
        </ProtectedRoute>
      } /> */}
      {/* <Route path="/professional/working" element={
        <ProtectedRoute requiredUserType="professional">
          <WorkingProfessional />
        </ProtectedRoute>
      } /> */}

      {/* About Page Route */}
      <Route path="/about" element={<AboutPage />} />

      {/* Services Section Route */}
      <Route path="/services" element={<ServicesSection />} />

      {/* Contact Page Route */}
      <Route path="/contact" element={<Contact />} />

      {/* Notification Page Route */}
      <Route path="/notifications" element={<NotificationPage />} />

      {/* Payment System Routes */}
      <Route path="/payment" element={<PaymentSystem />} />
      <Route path="/user/payment" element={
        <ProtectedRoute requiredUserType="user">
          <PaymentSystem />
        </ProtectedRoute>
      } />
      <Route path="/professional/payment" element={
        <ProtectedRoute requiredUserType="professional">
          <PaymentSystem />
        </ProtectedRoute>
      } />
    </Routes>
    </>
  );
}

export default App;