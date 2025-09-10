import React from 'react';
import { useSignupStore } from '../store/useSignupStore';

const Step3Preference: React.FC = () => {
  const { formData, errors, updateFormData } = useSignupStore();
  const interests = ['Technology', 'Travel', 'Food', 'Music', 'Sports', 'Reading', 'Art', 'Gaming'];

  const toggleInterest = (interest: string) => {
    const newInterests = formData.interests.includes(interest)
      ? formData.interests.filter(i => i !== interest)
      : [...formData.interests, interest];
    updateFormData('interests', newInterests);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-center text-gray-800">Your Preferences</h2>
      <p className="text-center text-gray-600">Let us know what you're into</p>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Interests</label>
        <div className="flex flex-wrap gap-2">
          {interests.map((interest) => (
            <button
              key={interest}
              type="button"
              onClick={() => toggleInterest(interest)}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                formData.interests.includes(interest)
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {interest}
            </button>
          ))}
        </div>
        {errors.interests && <p className="text-red-500 text-sm mt-2">{errors.interests}</p>}
        <p className="text-gray-500 text-sm mt-2">Please select at least one interest</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Notifications</label>
        <div className="space-y-3">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.emailNotifications}
              onChange={(e) => updateFormData('emailNotifications', e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Email Notifications</span>
          </label>
          
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.pushNotifications}
              onChange={(e) => updateFormData('pushNotifications', e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Push Notifications</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.smsNotifications}
              onChange={(e) => updateFormData('smsNotifications', e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">SMS Notifications</span>
          </label>
          
        </div>

      </div>
    </div>
  );
};

export default Step3Preference;