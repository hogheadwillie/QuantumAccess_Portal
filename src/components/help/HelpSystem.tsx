import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HelpCircle, 
  X, 
  ChevronRight, 
  Play, 
  Book, 
  Video, 
  MessageCircle,
  Search,
  ArrowRight,
  CheckCircle,
  Info,
  Lightbulb,
  Users,
  Shield,
  Database,
  Settings
} from 'lucide-react';

interface HelpSystemProps {
  isOpen: boolean;
  onClose: () => void;
}

interface GuideStep {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  content: string;
  tips: string[];
}

interface Tutorial {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  steps: GuideStep[];
}

export const HelpSystem: React.FC<HelpSystemProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'guide' | 'tutorials' | 'faq' | 'support'>('guide');
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const tutorials: Tutorial[] = [
    {
      id: 'getting-started',
      title: 'Getting Started with Quantum Enterprise',
      description: 'Learn the basics of navigating and using the platform',
      duration: '10 min',
      difficulty: 'Beginner',
      steps: [
        {
          id: 'dashboard',
          title: 'Understanding the Dashboard',
          description: 'Overview of the main dashboard and its components',
          icon: Users,
          content: 'The dashboard is your central hub for monitoring quantum systems. Here you can view real-time statistics, system health, and recent activity. The quantum features section shows the status of various quantum technologies including computing, wave functions, processors, and the entanglement network.',
          tips: [
            'Check the system health indicator regularly',
            'Use the stats cards to monitor key metrics',
            'Recent activity shows the latest system events'
          ]
        },
        {
          id: 'navigation',
          title: 'Navigation and Menu System',
          description: 'How to navigate between different sections',
          icon: ArrowRight,
          content: 'Use the top navigation bar to access different sections: Dashboard, Help Center, and Admin Panel (if you have admin privileges). The profile dropdown in the top right provides access to your profile settings and logout option.',
          tips: [
            'Bookmark frequently used sections',
            'Use keyboard shortcuts for faster navigation',
            'The breadcrumb trail shows your current location'
          ]
        },
        {
          id: 'profile',
          title: 'Managing Your Profile',
          description: 'Update your personal information and settings',
          icon: Users,
          content: 'Access your profile through the user menu. Here you can update your name, department, view your role and security clearance, and see your recent activity history.',
          tips: [
            'Keep your profile information up to date',
            'Review your activity logs regularly',
            'Contact admin if you need role changes'
          ]
        }
      ]
    },
    {
      id: 'admin-features',
      title: 'Admin Panel Features',
      description: 'Learn how to use administrative functions',
      duration: '15 min',
      difficulty: 'Advanced',
      steps: [
        {
          id: 'user-management',
          title: 'User Management',
          description: 'Managing users, roles, and permissions',
          icon: Shield,
          content: 'The admin panel allows you to view all users, modify their roles, activate/deactivate accounts, and monitor user activity. You can change user roles between User, Researcher, and Admin.',
          tips: [
            'Always verify user identity before role changes',
            'Monitor inactive accounts regularly',
            'Use audit logs to track administrative actions'
          ]
        },
        {
          id: 'system-monitoring',
          title: 'System Monitoring',
          description: 'Monitoring system health and performance',
          icon: Database,
          content: 'Monitor system statistics including total users, active users, audit logs, and help article views. The overview tab provides key metrics and recent activity summaries.',
          tips: [
            'Set up alerts for critical metrics',
            'Review system health daily',
            'Archive old audit logs periodically'
          ]
        },
        {
          id: 'settings',
          title: 'System Settings',
          description: 'Configuring system-wide settings',
          icon: Settings,
          content: 'Configure security settings like two-factor authentication requirements, session timeouts, and perform system maintenance tasks like database backups and health checks.',
          tips: [
            'Test settings in a staging environment first',
            'Document all configuration changes',
            'Schedule maintenance during low-usage periods'
          ]
        }
      ]
    }
  ];

  const faqs = [
    {
      question: 'How do I reset my password?',
      answer: 'Currently, password reset functionality is handled through the authentication system. Contact your administrator if you need assistance with password reset.'
    },
    {
      question: 'What are the different user roles?',
      answer: 'There are three user roles: User (basic access), Researcher (enhanced access to quantum research tools), and Admin (full system administration privileges).'
    },
    {
      question: 'How do I change my department?',
      answer: 'You can update your department in your user profile. Go to Profile > Edit and select your new department from the dropdown menu.'
    },
    {
      question: 'What is security clearance?',
      answer: 'Security clearance determines your access level to sensitive quantum research data. Levels are: Basic (standard access), Elevated (enhanced access), and Restricted (limited access).'
    },
    {
      question: 'How do I contact support?',
      answer: 'You can contact support through the Help Center using email (support@quantumenterprise.com), phone, or live chat options.'
    },
    {
      question: 'Can I export my activity data?',
      answer: 'Activity data export is currently not available through the UI. Contact your administrator for data export requests.'
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="absolute right-0 top-0 h-full w-full max-w-4xl bg-white shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <HelpCircle className="w-6 h-6 mr-3" />
              <h2 className="text-xl font-bold">Help & User Guide</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex space-x-1 mt-4 bg-white/10 rounded-lg p-1">
            {[
              { id: 'guide', label: 'Quick Guide', icon: Book },
              { id: 'tutorials', label: 'Tutorials', icon: Video },
              { id: 'faq', label: 'FAQ', icon: MessageCircle },
              { id: 'support', label: 'Support', icon: HelpCircle }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === id
                    ? 'bg-white text-indigo-600'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {/* Quick Guide Tab */}
            {activeTab === 'guide' && (
              <motion.div
                key="guide"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Quick Start Guide</h3>
                  <p className="text-gray-600 mb-6">
                    Welcome to Quantum Enterprise! This guide will help you get started with the platform.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <Users className="w-8 h-8 text-blue-600 mr-3" />
                      <h4 className="text-lg font-semibold text-gray-900">Dashboard Overview</h4>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Your dashboard provides real-time insights into quantum system performance, user activity, and system health.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Monitor system statistics
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        View quantum technology status
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Track recent activity
                      </li>
                    </ul>
                  </div>

                  <div className="bg-green-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <Shield className="w-8 h-8 text-green-600 mr-3" />
                      <h4 className="text-lg font-semibold text-gray-900">User Management</h4>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Manage your profile, view your role and security clearance, and track your activity history.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Update profile information
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        View security clearance
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Monitor account activity
                      </li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <Database className="w-8 h-8 text-purple-600 mr-3" />
                      <h4 className="text-lg font-semibold text-gray-900">Help Center</h4>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Access comprehensive help articles, search for solutions, and get support when needed.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Browse help articles
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Search for solutions
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Contact support team
                      </li>
                    </ul>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <Settings className="w-8 h-8 text-orange-600 mr-3" />
                      <h4 className="text-lg font-semibold text-gray-900">Admin Features</h4>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Administrative tools for managing users, monitoring system health, and configuring settings.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Manage user accounts
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        View audit logs
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Configure system settings
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Lightbulb className="w-6 h-6 text-indigo-600 mr-3" />
                    <h4 className="text-lg font-semibold text-gray-900">Pro Tips</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start">
                      <Info className="w-5 h-5 text-indigo-500 mr-3 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">Keyboard Shortcuts</p>
                        <p className="text-sm text-gray-600">Use Ctrl+/ to open this help system quickly</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Info className="w-5 h-5 text-indigo-500 mr-3 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">Regular Updates</p>
                        <p className="text-sm text-gray-600">Check your profile regularly to keep information current</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tutorials Tab */}
            {activeTab === 'tutorials' && !selectedTutorial && (
              <motion.div
                key="tutorials"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Interactive Tutorials</h3>
                  <p className="text-gray-600 mb-6">
                    Step-by-step tutorials to help you master the platform features.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {tutorials.map((tutorial) => (
                    <div
                      key={tutorial.id}
                      className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => setSelectedTutorial(tutorial)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <Play className="w-5 h-5 text-indigo-600 mr-2" />
                            <h4 className="text-lg font-semibold text-gray-900">{tutorial.title}</h4>
                          </div>
                          <p className="text-gray-600 mb-4">{tutorial.description}</p>
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="flex items-center text-gray-500">
                              <Video className="w-4 h-4 mr-1" />
                              {tutorial.duration}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tutorial.difficulty)}`}>
                              {tutorial.difficulty}
                            </span>
                            <span className="text-gray-500">
                              {tutorial.steps.length} steps
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400 ml-4" />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tutorial Detail View */}
            {activeTab === 'tutorials' && selectedTutorial && (
              <motion.div
                key="tutorial-detail"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => {
                      setSelectedTutorial(null);
                      setCurrentStep(0);
                    }}
                    className="flex items-center text-indigo-600 hover:text-indigo-700"
                  >
                    <ChevronRight className="w-4 h-4 mr-1 rotate-180" />
                    Back to Tutorials
                  </button>
                  <span className="text-sm text-gray-500">
                    Step {currentStep + 1} of {selectedTutorial.steps.length}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedTutorial.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-6">
                    <span>{selectedTutorial.duration}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(selectedTutorial.difficulty)}`}>
                      {selectedTutorial.difficulty}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / selectedTutorial.steps.length) * 100}%` }}
                  />
                </div>

                {/* Current Step */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  {(() => {
                    const IconComponent = selectedTutorial.steps[currentStep].icon;
                    return (
                      <>
                  <div className="flex items-center mb-4">
                        <IconComponent className="w-8 h-8 text-indigo-600 mr-3" />
                    <h4 className="text-xl font-semibold text-gray-900">
                      {selectedTutorial.steps[currentStep].title}
                    </h4>
                  </div>
                  
                  <p className="text-gray-600 mb-4">
                    {selectedTutorial.steps[currentStep].description}
                  </p>
                  
                  <div className="prose max-w-none mb-6">
                    <p>{selectedTutorial.steps[currentStep].content}</p>
                  </div>

                  {selectedTutorial.steps[currentStep].tips.length > 0 && (
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                        <Lightbulb className="w-4 h-4 text-blue-600 mr-2" />
                        Pro Tips
                      </h5>
                      <ul className="space-y-1">
                        {selectedTutorial.steps[currentStep].tips.map((tip, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-start">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                      </>
                    );
                  })()}
                </div>

                {/* Navigation */}
                <div className="flex justify-between">
                  <button
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setCurrentStep(Math.min(selectedTutorial.steps.length - 1, currentStep + 1))}
                    disabled={currentStep === selectedTutorial.steps.length - 1}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {currentStep === selectedTutorial.steps.length - 1 ? 'Complete' : 'Next'}
                  </button>
                </div>
              </motion.div>
            )}

            {/* FAQ Tab */}
            {activeTab === 'faq' && (
              <motion.div
                key="faq"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search FAQs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {filteredFaqs.map((faq, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
                      <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <MessageCircle className="w-5 h-5 text-indigo-600 mr-2" />
                        {faq.question}
                      </h4>
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>

                {filteredFaqs.length === 0 && (
                  <div className="text-center py-8">
                    <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">No FAQs found</h4>
                    <p className="text-gray-600">Try adjusting your search terms</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Support Tab */}
            {activeTab === 'support' && (
              <motion.div
                key="support"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Get Support</h3>
                  <p className="text-gray-600 mb-6">
                    Need additional help? Our support team is here to assist you.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <MessageCircle className="w-8 h-8 text-blue-600 mr-3" />
                      <h4 className="text-lg font-semibold text-gray-900">Live Chat</h4>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Get instant help from our support team through live chat.
                    </p>
                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                      Start Chat
                    </button>
                  </div>

                  <div className="bg-green-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <HelpCircle className="w-8 h-8 text-green-600 mr-3" />
                      <h4 className="text-lg font-semibold text-gray-900">Email Support</h4>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Send us an email and we'll get back to you within 24 hours.
                    </p>
                    <a
                      href="mailto:support@quantumenterprise.com"
                      className="block w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors text-center"
                    >
                      Send Email
                    </a>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <span className="font-medium text-gray-700 w-20">Email:</span>
                      <span className="text-gray-600">support@quantumenterprise.com</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium text-gray-700 w-20">Phone:</span>
                      <span className="text-gray-600">+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium text-gray-700 w-20">Hours:</span>
                      <span className="text-gray-600">Monday - Friday, 9:00 AM - 6:00 PM EST</span>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Info className="w-6 h-6 text-yellow-600 mr-3" />
                    <h4 className="text-lg font-semibold text-gray-900">Before Contacting Support</h4>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                      Check the FAQ section for common questions
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                      Try the interactive tutorials for step-by-step guidance
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                      Have your account information ready when contacting support
                    </li>
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};