export interface Patient {
  id: string;
  hospitalName: string;
  patientName: string;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  mobileNo: string;
  referredBy: string;
  dateTime: string;
}

export type PatientRegistration = Omit<Patient, 'id'>;

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface User {
  id: string;
  username: string;
  role: string;
  token?: string;
}
