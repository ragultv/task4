import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FormData, FormErrors } from '../types/types';

interface SignupState {
  currentStep: number;
  formData: FormData;
  errors: FormErrors;
  
  // Actions
  setCurrentStep: (step: number) => void;
  updateFormData: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
  setErrors: (errors: FormErrors) => void;
  clearError: (field: string) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetForm: () => void;
}

const initialFormData: FormData = {
  email: '',
  password: '',
  confirmPassword: '',
  fullName: '',
  phoneNumber: '',
  dateOfBirth: '',
  interests: [],
  emailNotifications: true,
  pushNotifications: false,
  smsNotifications: false,
};

export const useSignupStore = create<SignupState>()(
  persist(
    (set, get) => ({
      currentStep: 1,
      formData: initialFormData,
      errors: {},

      setCurrentStep: (step) => set({ currentStep: step }),

      updateFormData: (field, value) => {
        set((state) => ({
          formData: { ...state.formData, [field]: value },
          errors: { ...state.errors, [field]: '' }, 
        }));
      },

      setErrors: (errors) => set({ errors }),

      clearError: (field) => {
        set((state) => {
          const newErrors = { ...state.errors };
          delete newErrors[field];
          return { errors: newErrors };
        });
      },

      nextStep: () => {
        const { currentStep } = get();
        set({ currentStep: Math.min(currentStep + 1, 4) });
      },

      prevStep: () => {
        const { currentStep } = get();
        set({ currentStep: Math.max(currentStep - 1, 1) });
      },

      resetForm: () => {
        set({
          currentStep: 1,
          formData: initialFormData,
          errors: {},
        });
      },
    }),
    {
      name: 'signup-storage'
    }
  )
);