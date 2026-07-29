export interface User {
  id?: number;
  name: string;
  lastname: string;
  email: string;
  password?: string;
  role?: {
    id: number;
    name: string;
    description: string;
  };
}