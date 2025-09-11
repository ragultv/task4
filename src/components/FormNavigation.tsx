


import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { FormNavigationProps } from '../types/types';
import { useSignupStore } from '../store/useSignupStore';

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
    if (isLastStep) {
      const ok = onSubmit();
      if (ok) {
        alert('Form submitted successfully!');
        navigate('/');
      }
      return;
    }

    const nextPath = currentStep === 1 ? '/personal' :
                    currentStep === 2 ? '/interests' :
                    currentStep === 3 ? '/review' : '/';

    const ok = onNext();
    if (ok) navigate(nextPath);
  };

  const handleBack = () => {
    if (isFirstStep) return;

    const prevPath = currentStep === 2 ? '/' :
                    currentStep === 3 ? '/personal' :
                    currentStep === 4 ? '/interests' : '/';
    
    const { setCurrentStep } = useSignupStore.getState();
    setCurrentStep(currentStep - 1);
    navigate(prevPath);
  };
  
  return (
    <div className="flex justify-between pt-6">
      {!isFirstStep && (
        <button
          type="button"
          onClick={handleBack}
          className="px-6 py-2 rounded-md bg-white border text-gray-600"
        >
          Back
        </button>
      )}
      {isFirstStep && (
        <div></div>  
      )}
      
      <button
        type="button"
        onClick={handleNext}
        className="px-6 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
      >
        {isLastStep ? 'Submit' : 'Next'}
      </button>
    </div>
  );
};

export default FormNavigation;