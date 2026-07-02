export interface User {
  id: string;
  firstName: string;
  lastName: string;
  dob: string;
  age: number;
  phone: string;
  email: string;
  gender: string;
  address: string;
  country: string;
  state: string;
  departments: string[];
}

export interface Option {
  label: string;
  value: string;
}