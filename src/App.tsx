import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSignupStore } from './store/useSignupStore';
import { useFormValidation } from './hooks/FormValidation';
import StepProgress from './components/StepProgress';
import FormNavigation from './components/FormNavigation';
import Step1Account from './pages/Step1Account';
import Step2Personal from './pages/Step2Personal';
import Step3Preference from './pages/Step3Preference';
import Step4Review from './pages/Step4Review';

const FormLayout: React.FC<{ children: React.ReactNode; step: number }> = ({ children, step }) => {
  const { currentStep, setCurrentStep } = useSignupStore();
  const totalSteps = 4;
  
  // Keep the currentStep in sync with the route
  React.useEffect(() => {
    setCurrentStep(step);
  }, [step, setCurrentStep]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <StepProgress currentStep={currentStep} totalSteps={totalSteps} />
        <form className="space-y-6">
          {children}
        </form>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const { validateStep, isStepValid } = useFormValidation();
  const { currentStep, formData, nextStep, prevStep } = useSignupStore();

  const handleNext = () => {
    // Run validation to show errors
    const isValid = validateStep(currentStep);
    
    // Only proceed if the current step is valid
    if (isValid && currentStep < 4) {
      nextStep();
      return true;
    }
    
    return false;
  };

  const { resetForm } = useSignupStore();

  const handleSubmit = () => {
    if (validateStep(currentStep)) {
      console.log('Final form data:', formData);
      resetForm();
      return true;
    }
    return false;
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <FormLayout step={1}>
            <Step1Account />
            <FormNavigation
              currentStep={1}
              totalSteps={4}
              onBack={() => {}}
              onNext={handleNext}
              onSubmit={handleSubmit}
              isValid={isStepValid(1)}
            />
          </FormLayout>
        } />
        
        <Route path="/personal" element={
          <FormLayout step={2}>
            <Step2Personal />
            <FormNavigation
              currentStep={2}
              totalSteps={4}
              onBack={prevStep}
              onNext={handleNext}
              onSubmit={handleSubmit}
              isValid={isStepValid(2)}
            />
          </FormLayout>
        } />
        
        <Route path="/interests" element={
          <FormLayout step={3}>
            <Step3Preference />
            <FormNavigation
              currentStep={3}
              totalSteps={4}
              onBack={prevStep}
              onNext={handleNext}
              onSubmit={handleSubmit}
              isValid={isStepValid(3)}
            />
          </FormLayout>
        } />
        
        <Route path="/review" element={
          <FormLayout step={4}>
            <Step4Review />
            <FormNavigation
              currentStep={4}
              totalSteps={4}
              onBack={prevStep}
              onNext={handleNext}
              onSubmit={handleSubmit}
              isValid={isStepValid(4)}
            />
          </FormLayout>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;