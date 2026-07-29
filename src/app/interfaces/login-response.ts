import { User } from './user';

export interface LoginResponse {
  token: string;
  expiresIn: number;
  authUser: User;
}