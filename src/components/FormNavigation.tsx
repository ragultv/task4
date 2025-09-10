


import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { FormNavigationProps } from '../types/types';

const FormNavigation: React.FC<FormNavigationProps> = ({ 
  currentStep, 
  totalSteps,
  onNext,
  onSubmit, 
  isValid 
}) => {
  const navigate = useNavigate();
  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;

  const handleNext = () => {
    if (!isValid) return;
    
    if (isLastStep) {
      onSubmit();
      alert('Form submitted successfully!');
      navigate('/');
      return;
    }

    const nextPath = currentStep === 1 ? '/personal' :
                    currentStep === 2 ? '/interests' :
                    currentStep === 3 ? '/review' : '/';
    
    onNext();
    navigate(nextPath);
  };

  const handleBack = () => {
    if (isFirstStep) return;

    const prevPath = currentStep === 2 ? '/' :
                    currentStep === 3 ? '/personal' :
                    currentStep === 4 ? '/interests' : '/';
    
    navigate(prevPath);
  };
  
  return (
    <div className="flex justify-between pt-6">
      <button

        type="button"
        onClick={handleBack}
        disabled={isFirstStep}
        className={`px-6 py-2 rounded-md bg-white border ${
          isFirstStep 
            ? 'text-gray-400 cursor-not-allowed' 
            : 'text-gray-600 '
        }`}
      >
        {isFirstStep ? '' : 'Back'}
      </button>
      
      <button
        type="button"
        onClick={handleNext}
        disabled={!isValid}
        className={`px-6 py-2 rounded-md ${
          isValid
            ? 'bg-blue-600 text-white hover:bg-blue-700'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {isLastStep ? 'Submit' : 'Next'}
      </button>
    </div>
  );
};

export default FormNavigation;