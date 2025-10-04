import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Activity, 
  Shield, 
  Database,
  Clock,
  CheckCircle,
  BarChart3,
  Atom,
  Waves,
  Cpu,
  Globe
} from 'lucide-react';
import { useAuth } from '../AuthProvider';
import { ContextualHelp } from '../help/ContextualHelp';

export const Dashboard: React.FC = () => {
  const { profile } = useAuth();

  const stats = [
    {
      name: 'Active Users',
      value: '2,847',
      change: '+12%',
      changeType: 'positive',
      icon: Users,
      color: 'bg-blue-500',
      bgImage: 'https://images.pexels.com/photos/220201/pexels-photo-220201.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'System Health',
      value: '99.9%',
      change: '+0.1%',
      changeType: 'positive',
      icon: Activity,
      color: 'bg-green-500',
      bgImage: 'https://images.pexels.com/photos/2156/sky-earth-space-working.jpg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Data Processing',
      value: '1.2TB',
      change: '+8%',
      changeType: 'positive',
      icon: Database,
      color: 'bg-purple-500',
      bgImage: 'https://images.pexels.com/photos/355948/pexels-photo-355948.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Security Score',
      value: '98/100',
      change: '+2',
      changeType: 'positive',
      icon: Shield,
      color: 'bg-orange-500',
      bgImage: 'https://images.pexels.com/photos/73873/star-clusters-rosette-nebula-star-galaxies-73873.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      action: 'System backup completed',
      time: '2 minutes ago',
      status: 'success',
      icon: CheckCircle,
      description: 'Quantum data synchronization successful'
    },
    {
      id: 2,
      action: 'New user registration',
      time: '5 minutes ago',
      status: 'info',
      icon: Users,
      description: 'Dr. Sarah Chen joined Quantum Research'
    },
    {
      id: 3,
      action: 'Security scan initiated',
      time: '10 minutes ago',
      status: 'warning',
      icon: Shield,
      description: 'Quantum encryption protocols verified'
    },
    {
      id: 4,
      action: 'Data synchronization',
      time: '15 minutes ago',
      status: 'success',
      icon: Database,
      description: 'Particle simulation data updated'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-blue-600 bg-blue-100';
    }
  };

  // Add fallback for profile name
  const displayName = profile?.full_name || 'User';

  const quantumFeatures = [
    {
      title: 'Quantum Computing',
      description: 'Advanced quantum algorithms and simulations',
      icon: Atom,
      image: 'https://images.pexels.com/photos/355948/pexels-photo-355948.jpeg?auto=compress&cs=tinysrgb&w=600',
      progress: 87
    },
    {
      title: 'Wave Functions',
      description: 'Real-time quantum state analysis',
      icon: Waves,
      image: 'https://images.pexels.com/photos/220201/pexels-photo-220201.jpeg?auto=compress&cs=tinysrgb&w=600',
      progress: 92
    },
    {
      title: 'Quantum Processors',
      description: 'Next-generation quantum processing units',
      icon: Cpu,
      image: 'https://images.pexels.com/photos/2156/sky-earth-space-working.jpg?auto=compress&cs=tinysrgb&w=600',
      progress: 78
    },
    {
      title: 'Entanglement Network',
      description: 'Global quantum communication grid',
      icon: Globe,
      image: 'https://images.pexels.com/photos/73873/star-clusters-rosette-nebula-star-galaxies-73873.jpeg?auto=compress&cs=tinysrgb&w=600',
      progress: 95
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
      {/* Quantum Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 opacity-10 animate-pulse">
          <img 
            src="https://images.pexels.com/photos/355948/pexels-photo-355948.jpeg?auto=compress&cs=tinysrgb&w=800" 
            alt="Quantum Space" 
            className="w-full h-full object-cover rounded-full blur-sm"
          />
        </div>
        <div className="absolute bottom-0 left-0 w-64 h-64 opacity-10 animate-pulse delay-1000">
          <img 
            src="https://images.pexels.com/photos/220201/pexels-photo-220201.jpeg?auto=compress&cs=tinysrgb&w=600" 
            alt="Quantum Particles" 
            className="w-full h-full object-cover rounded-full blur-sm"
          />
        </div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 opacity-5 animate-pulse delay-2000">
          <img 
            src="https://images.pexels.com/photos/73873/star-clusters-rosette-nebula-star-galaxies-73873.jpeg?auto=compress&cs=tinysrgb&w=300" 
            alt="Quantum Field" 
            className="w-full h-full object-cover rounded-full blur-sm"
          />
        </div>
      </div>

      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 relative z-10"
      >
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img 
              src="https://images.pexels.com/photos/355948/pexels-photo-355948.jpeg?auto=compress&cs=tinysrgb&w=1200" 
              alt="Quantum Background" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10">
            <div className="flex items-center mb-4">
              <Atom className="w-12 h-12 mr-4 animate-spin" style={{ animationDuration: '8s' }} />
              <div className="flex items-center">
                <h1 className="text-4xl font-bold mr-3">
                  Welcome back, {displayName}
                </h1>
                <ContextualHelp
                  title="Dashboard Overview"
                  content="This is your main control center for monitoring quantum systems and accessing key features."
                  tips={[
                    "Check system health indicators regularly",
                    "Monitor quantum technology progress",
                    "Review recent activity for updates"
                  ]}
                  position="bottom"
                />
              </div>
            </div>
            </div>
            <p className="text-indigo-100 text-lg mb-4">
              Quantum Enterprise Control Center - Managing the future of quantum computing
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span>Quantum Systems Online</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></div>
                <span>Neural Networks Active</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-2 animate-pulse"></div>
                <span>Quantum Entanglement Stable</span>
              </div>
            </div>
          <div className="absolute top-4 right-4 w-20 h-20 opacity-30">
            <img 
              src="https://images.pexels.com/photos/220201/pexels-photo-220201.jpeg?auto=compress&cs=tinysrgb&w=200" 
              alt="Quantum Symbol" 
              className="w-full h-full object-cover rounded-full animate-pulse"
            />
          </div>
        </div>
      </motion.div>

      {/* Quantum Features Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 relative z-10"
      >
        <div className="flex items-center justify-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mr-3">
            Quantum Technologies Overview
          </h2>
          <ContextualHelp
            title="Quantum Technologies"
            content="Monitor the status and progress of various quantum computing technologies and systems."
            tips={[
              "Progress bars show system efficiency",
              "Click on cards for detailed information",
              "Green indicators mean optimal performance"
            ]}
            position="bottom"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quantumFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-32 overflow-hidden">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-2 left-2">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{feature.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Progress</span>
                  <span className="text-sm font-medium text-gray-900">{feature.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-1000" 
                    style={{ width: `${feature.progress}%` }}
                  ></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 relative z-10">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 relative overflow-hidden hover:shadow-md transition-shadow duration-300"
          >
            <div className="absolute top-0 right-0 w-20 h-20 opacity-10 overflow-hidden">
              <img 
                src={stat.bgImage} 
                alt="Quantum Pattern" 
                className="w-full h-full object-cover rounded-bl-3xl"
              />
            </div>
            <div className="flex items-center relative z-10">
              <div className={`${stat.color} p-3 rounded-lg shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <div className="flex items-center">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <span className={`ml-2 text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        {/* System Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 relative overflow-hidden"
        >
          <div className="absolute bottom-0 right-0 w-32 h-32 opacity-5">
            <img 
              src="https://images.pexels.com/photos/355948/pexels-photo-355948.jpeg?auto=compress&cs=tinysrgb&w=300" 
              alt="Quantum Visualization" 
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-indigo-600" />
                Quantum System Performance
              </h3>
              <ContextualHelp
                title="System Performance"
                content="Real-time monitoring of quantum processor performance metrics including CPU usage, memory, and storage."
                tips={[
                  "Monitor CPU usage to prevent overload",
                  "Memory usage affects processing speed",
                  "Storage levels impact data processing"
                ]}
                position="left"
              />
            </div>
            <p className="text-sm text-gray-600 mt-1">Real-time monitoring of quantum processors</p>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <Cpu className="w-4 h-4 mr-2 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">Quantum CPU Usage</span>
                  </div>
                  <span className="text-sm text-gray-500">67%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full shadow-sm" style={{ width: '67%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <Waves className="w-4 h-4 mr-2 text-green-600" />
                    <span className="text-sm font-medium text-gray-700">Quantum Memory</span>
                  </div>
                  <span className="text-sm text-gray-500">45%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full shadow-sm" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <Database className="w-4 h-4 mr-2 text-yellow-600" />
                    <span className="text-sm font-medium text-gray-700">Quantum Storage</span>
                  </div>
                  <span className="text-sm text-gray-500">78%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-3 rounded-full shadow-sm" style={{ width: '78%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 opacity-5">
            <img 
              src="https://images.pexels.com/photos/73873/star-clusters-rosette-nebula-star-galaxies-73873.jpeg?auto=compress&cs=tinysrgb&w=200" 
              alt="Activity Background" 
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-green-600" />
              Recent Activity
            </h3>
            <p className="text-sm text-gray-600 mt-1">Latest system events and updates</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 relative">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(activity.status)}`}>
                    <activity.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.description}</p>
                    <div className="flex items-center mt-2">
                      <Clock className="w-3 h-3 text-gray-400 mr-1" />
                      <span className="text-xs text-gray-500">{activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};