import { useSignupStore } from '../store/useSignupStore';
import type { FormErrors } from '../types/types';

export const useFormValidation = () => {
  const { formData, setErrors } = useSignupStore();

  const validateStep = (step: number): boolean => {
    const newErrors: FormErrors = {};
    
    switch (step) {
      case 1:
        if (!formData.email || !formData.email.includes('@')) {
          newErrors.email = 'Please enter a valid email address';
        }
        if (!formData.password || formData.password.length < 6) {
          newErrors.password = 'Password must be at least 6 characters';
        }
        if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        }
        break;
      case 2:
        if (!formData.fullName.trim()) {
          newErrors.fullName = 'Please enter a valid name';
        }
        break;
      case 3:
        if (formData.interests.length === 0) {
          newErrors.interests = 'Please select at least one interest';
        }
        if (formData.smsNotifications && !formData.phoneNumber) {
          newErrors.smsNotifications = 'Phone number required for SMS notifications';
        }
        break;

    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.email && formData.password && formData.confirmPassword && 
                 formData.password === formData.confirmPassword);
      case 2:
        return !!formData.fullName.trim();
      case 3:
        return formData.interests.length > 0 && 
               (!formData.smsNotifications || !!formData.phoneNumber);
      case 4:
        return true;
      default:
        return false;
    }
  };

  return { validateStep, isStepValid };
};