import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface SignupData {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  dob: string;
  gender: string;
  country: string;
  state: string;
  city: string;
  zip: string;
  jobTitle: string;
  experience: string;
  skills: string[];
  industry: string;
  resume: File | null;
  linkedin: string;
  github: string;
  currentStep: number;
}

interface SignupStore {
  data: SignupData;
  updateData: (fields: Partial<SignupData>) => void;
  setCurrentStep: (step: number) => void;
  reset: () => void;
}

const initialState: SignupData = {
  email: "",
  password: "",
  fullName: "",
  phone: "",
  dob: "",
  gender: "",
  country: "",
  state: "",
  city: "",
  zip: "",
  jobTitle: "",
  experience: "",
  skills: [],
  industry: "",
  resume: null,
  linkedin: "",
  github: "",
  currentStep: 1
};

export const useSignupStore = create<SignupStore>()(
  persist(
    (set) => ({
      data: initialState,
      updateData: (fields) =>
        set((state) => ({
          data: { ...state.data, ...fields }
        })),
      setCurrentStep: (step) =>
        set((state) => ({
          data: { ...state.data, currentStep: step }
        })),
      reset: () =>
        set({
          data: initialState
        }),
    }),
    {
      name: 'signup-storage', // unique name for localStorage key
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        data: {
          ...state.data,
          resume: null // Don't persist File object
        }
      })
    }
  )
);
