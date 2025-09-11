
export interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  phoneNumber: string;
  dateOfBirth: string;
  interests: string[];
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
}

export interface FormErrors {
  [key: string]: string;
}

export interface StepProgressProps {
  currentStep: number;
  totalSteps: number;
}

export interface FormNavigationProps {
  currentStep: number;
  totalSteps: number;
  onBack?: () => void;
  onNext: () => boolean;
  onSubmit: () => boolean;
  isValid: boolean;
}


