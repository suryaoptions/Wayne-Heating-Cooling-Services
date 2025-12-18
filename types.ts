
export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectDetails: string;
  status: 'New' | 'Qualified' | 'Booked' | 'Closed';
  date: string;
}

export interface Project {
  id: string;
  title: string;
  status: 'Active' | 'Completed';
  image: string;
}

export type ViewState = 'landing' | 'dashboard';
