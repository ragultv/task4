import React from 'react';
import { useSignupStore } from '../store/useSignupStore';

const Step2Personal: React.FC = () => {
  const { formData, errors, updateFormData } = useSignupStore();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-center text-gray-800">Personal Details</h2>
      <p className="text-center text-gray-600">Please provide your personal information</p>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
        <input
          type="text"
          value={formData.fullName}
          onChange={(e) => updateFormData('fullName', e.target.value)}
          placeholder="Enter your full name"
          className={`w-full p-3 border rounded-md ${errors.fullName ? 'border-red-500' : 'border-gray-300'}`}
        />
        {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
        <input
          type="tel"
          value={formData.phoneNumber}
          onChange={(e) => updateFormData('phoneNumber', e.target.value)}
          placeholder="Enter your phone number"
          className="w-full p-3 border border-gray-300 rounded-md "
        />
        {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
        <input
          type="date"
          value={formData.dateOfBirth}
          onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
          placeholder="YYYY-MM-DD"
          className="w-full p-3 border border-gray-300 rounded-md "
        />
        {errors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>}
      </div>
    </div>
  );
};

export default Step2Personal;