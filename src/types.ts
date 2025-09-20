export type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  age: number;
  gender?: string;
  phone?: string;
  birthDate?: string;
  username?: string;
};

export type UsersResponse = {
  users: User[];
  total: number;
  skip: number;
  limit: number;
};
