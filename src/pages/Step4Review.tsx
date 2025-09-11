import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSignupStore } from '../store/useSignupStore';

const Step4Review: React.FC = () => {
  const { formData, setCurrentStep } = useSignupStore();
  const navigate = useNavigate();

  const handleEdit = (step: number) => {
    setCurrentStep(step);
    // Navigate to the appropriate route based on the step
    const path = step === 1 ? '/' :
                step === 2 ? '/personal' :
                step === 3 ? '/interests' : '/review';
    navigate(path);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-center text-gray-800">Review Your Information</h2>
      <p className="text-center text-gray-600">Please review all the information you previously provided</p>
      
      <div className="space-y-6">
        <div className="border-b pb-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-medium text-gray-800">Account Info</h3>
            <button 
              onClick={() => handleEdit(1)}
              className="text-blue-600 text-sm hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="space-y-2 text-sm text-gray-600">
            <div><span className="font-medium">Email:</span> {formData.email}</div>
            <div><span className="font-medium">Password:</span> {formData.password}</div>
          </div>
        </div>

        <div className="border-b pb-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-medium text-gray-800">Personal Details</h3>
            <button 
              onClick={() => handleEdit(2)}
              className="text-blue-600 text-sm hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div><span className="font-medium">First Name:</span> {formData.fullName.split(' ')[0] || 'John'}</div>
            <div><span className="font-medium">Last Name:</span> {formData.fullName.split(' ').slice(1).join(' ') || ''}</div>
            <div><span className="font-medium">Phone Number:</span> {formData.phoneNumber || '(555) 123-4567'}</div>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-medium text-gray-800">Preferences</h3>
            <button 
              onClick={() => handleEdit(3)}
              className="text-blue-600 text-sm hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="space-y-2 text-sm text-gray-600">
            <div>
              <span className="font-medium">Interests:</span>{formData.interests.length > 0 ? (
                <span className="ml-2">{formData.interests.join(', ')}</span>
              ) : (
                <span className="ml-2 text-gray-400">None selected</span>
              )}

            </div>
            <div>
              <span className="font-medium">Newsletter Subscription:</span>
              <span className="ml-2">{formData.emailNotifications ? 'Subscribed' : 'Not Subscribed'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step4Review;