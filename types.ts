
export interface TalentFormData {
  // Section 1
  fullName: string;
  email: string;
  phone: string;
  location: string;
  
  // Section 2
  primaryRole: string;
  yearsExperience: string;
  employmentPreference: string[];
  
  // Section 3
  languages: string[];
  otherLanguage: string;
  frameworks: string[];
  otherFramework: string;
  problemSolvingRating: number;
  communicationRating: number;
  
  // Section 4
  githubUrl: string;
  portfolioUrl: string;
  linkedinUrl: string;
  cvFileName: string;
  
  // Section 5
  salaryExpectation: string;
  startDate: string;
  
  // Section 6
  additionalNotes: string;
  
  // Section 7
  confirmedTechnicalTest: boolean;
}

export enum FormStatus {
  IDLE = 'IDLE',
  SUBMITTING = 'SUBMITTING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
