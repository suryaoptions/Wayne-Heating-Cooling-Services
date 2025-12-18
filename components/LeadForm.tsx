
import React, { useState } from 'react';

interface LeadFormProps {
  onSuccess: () => void;
}

const LeadForm: React.FC<LeadFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    projectDetails: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onSuccess();
      setFormData({ firstName: '', lastName: '', phone: '', email: '', projectDetails: '' });
    }, 1500);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-2xl border border-blue-100">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Expert Service</h3>
      <p className="text-orange-600 font-semibold text-sm mb-4">Fast Response • Certified Technicians • Honest Pricing</p>
      
      <ul className="text-sm text-gray-600 mb-6 space-y-1">
        <li className="flex items-center">
          <span className="text-blue-500 mr-2">❄️</span> Free Estimates on New Installations
        </li>
        <li className="flex items-center">
          <span className="text-orange-500 mr-2">🔥</span> 24/7 Emergency Service Available
        </li>
        <li className="flex items-center">
          <span className="text-blue-500 mr-2">🛡️</span> Fully Licensed & Insured (NJ)
        </li>
      </ul>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">First Name</label>
            <input
              required
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.firstName}
              onChange={e => setFormData({...formData, firstName: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Last Name</label>
            <input
              required
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.lastName}
              onChange={e => setFormData({...formData, lastName: e.target.value})}
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Phone Number</label>
          <input
            required
            type="tel"
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={formData.phone}
            onChange={e => setFormData({...formData, phone: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Email Address</label>
          <input
            required
            type="email"
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Service Needed</label>
          <textarea
            required
            placeholder="Tell us about your HVAC issue (AC repair, furnace noise, new installation quote, etc.)"
            rows={3}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={formData.projectDetails}
            onChange={e => setFormData({...formData, projectDetails: e.target.value})}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-lg shadow-lg transition-all transform hover:-translate-y-1"
        >
          {loading ? 'Submitting...' : 'Get My Free Estimate'}
        </button>
      </form>
    </div>
  );
};

export default LeadForm;
