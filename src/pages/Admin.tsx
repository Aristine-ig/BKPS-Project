import React, { useState, useEffect } from 'react';
import { Eye, Mail, Phone, Calendar, User, Briefcase, FileText, Download, Filter, Search, Lock } from 'lucide-react';

interface Application {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  type: 'intern' | 'volunteer';
  field: string;
  experience: string;
  motivation: string;
  availability: string;
  submittedAt: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
}

const Admin: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'intern' | 'volunteer'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'reviewed' | 'accepted' | 'rejected'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  useEffect(() => {
    // Check if already authenticated
    const authStatus = localStorage.getItem('adminAuth');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      loadApplications();
    }
  }, []);

  const loadApplications = () => {
    const storedApplications = localStorage.getItem('applications');
    if (storedApplications) {
      setApplications(JSON.parse(storedApplications));
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check for demo (in production, use proper authentication)
    if (password === 'admin123') {
      setIsAuthenticated(true);
      localStorage.setItem('adminAuth', 'true');
      loadApplications();
    } else {
      alert('Invalid password. Try: admin123');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminAuth');
    setPassword('');
  };

  const updateApplicationStatus = (id: string, status: Application['status']) => {
    const updatedApplications = applications.map(app =>
      app.id === id ? { ...app, status } : app
    );
    setApplications(updatedApplications);
    localStorage.setItem('applications', JSON.stringify(updatedApplications));
    
    if (selectedApplication?.id === id) {
      setSelectedApplication({ ...selectedApplication, status });
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesType = filterType === 'all' || app.type === filterType;
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    const matchesSearch = !searchTerm || 
      app.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.field.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesType && matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'reviewed': return 'bg-blue-100 text-blue-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-8 mx-2 sm:mx-auto">
          <div className="text-center mb-6">
            <Lock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Admin Access</h2>
            <p className="text-gray-600">Please enter the admin password to continue.</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-3 sm:space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Enter admin password"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 sm:py-4 px-4 rounded-xl hover:shadow-lg transition-all duration-200"
            >
              Access Admin Panel
            </button>
          </form>
          
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 text-center">
              <strong>Demo Password:</strong> admin123
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 sm:mb-8 space-y-2 sm:space-y-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="self-start sm:self-auto px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Total Applications</h3>
          <p className="text-2xl sm:text-3xl font-bold text-gray-800">{applications.length}</p>
        </div>
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Pending Review</h3>
          <p className="text-2xl sm:text-3xl font-bold text-yellow-600">
            {applications.filter(app => app.status === 'pending').length}
          </p>
        </div>
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Accepted</h3>
          <p className="text-2xl sm:text-3xl font-bold text-green-600">
            {applications.filter(app => app.status === 'accepted').length}
          </p>
        </div>
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Interns vs Volunteers</h3>
          <p className="text-xs sm:text-sm text-gray-600">
            {applications.filter(app => app.type === 'intern').length} / {applications.filter(app => app.type === 'volunteer').length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Applications List */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          <div className="bg-white rounded-xl shadow-md">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">Applications</h2>
              
              {/* Filters and Search */}
              <div className="flex flex-col gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="flex items-center space-x-2 w-full">
                  <Search className="h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search applicants..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value as any)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="all">All Types</option>
                    <option value="intern">Interns</option>
                    <option value="volunteer">Volunteers</option>
                  </select>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as any)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="max-h-80 sm:max-h-96 overflow-y-auto">
              {filteredApplications.length === 0 ? (
                <div className="p-6 sm:p-8 text-center text-gray-500">
                  No applications found matching your criteria.
                </div>
              ) : (
                filteredApplications.map((app) => (
                  <div
                    key={app.id}
                    onClick={() => setSelectedApplication(app)}
                    className={`p-3 sm:p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedApplication?.id === app.id ? 'bg-blue-50 border-blue-200' : ''
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">
                          {app.firstName} {app.lastName}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 truncate">{app.email}</p>
                        <p className="text-sm text-gray-500">{app.field}</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1 sm:space-y-2 ml-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(app.status)}`}>
                          {app.status}
                        </span>
                        <span className="text-xs text-gray-500 capitalize">{app.type}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Application Details */}
        <div className="lg:col-span-1 order-1 lg:order-2">
          {selectedApplication ? (
            <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800">Application Details</h3>
                <Eye className="h-5 w-5 text-gray-400" />
              </div>

              <div className="space-y-3 sm:space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-700 flex items-center mb-2">
                    <User className="h-4 w-4 mr-2" />
                    Personal Information
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600">
                    <strong>Name:</strong> {selectedApplication.firstName} {selectedApplication.lastName}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 break-all">
                    <strong>Email:</strong> {selectedApplication.email}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600">
                    <strong>Phone:</strong> {selectedApplication.phone}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 flex items-center mb-2">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Application Details
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600">
                    <strong>Type:</strong> <span className="capitalize">{selectedApplication.type}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600">
                    <strong>Field:</strong> {selectedApplication.field}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600">
                    <strong>Availability:</strong> {selectedApplication.availability}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 flex items-center mb-2">
                    <FileText className="h-4 w-4 mr-2" />
                    Experience
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {selectedApplication.experience || 'No experience provided.'}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Motivation</h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {selectedApplication.motivation}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 flex items-center mb-2">
                    <Calendar className="h-4 w-4 mr-2" />
                    Application Date
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600">
                    {new Date(selectedApplication.submittedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Update Status</h4>
                  <div className="grid grid-cols-2 gap-1 sm:gap-2">
                    <button
                      onClick={() => updateApplicationStatus(selectedApplication.id, 'reviewed')}
                      className="px-2 sm:px-3 py-2 bg-blue-500 text-white text-xs sm:text-sm rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      <span className="hidden sm:inline">Mark </span>Reviewed
                    </button>
                    <button
                      onClick={() => updateApplicationStatus(selectedApplication.id, 'accepted')}
                      className="px-2 sm:px-3 py-2 bg-green-500 text-white text-xs sm:text-sm rounded-lg hover:bg-green-600 transition-colors"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => updateApplicationStatus(selectedApplication.id, 'rejected')}
                      className="px-2 sm:px-3 py-2 bg-red-500 text-white text-xs sm:text-sm rounded-lg hover:bg-red-600 transition-colors"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => updateApplicationStatus(selectedApplication.id, 'pending')}
                      className="px-2 sm:px-3 py-2 bg-gray-500 text-white text-xs sm:text-sm rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(selectedApplication.status)}`}>
                    Current Status: {selectedApplication.status}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 text-center text-gray-500">
              <Eye className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Select an application to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;