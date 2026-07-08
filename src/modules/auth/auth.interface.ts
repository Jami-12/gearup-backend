export interface IRegisterUser {
  name: string;
  email: string;
  password: string;
  profileImage?: string;
  role?: "ADMIN" | "CUSTOMER" | "PROVIDER";
  activeStatus?: "SUSPENDED" | "ACTIVE";
}

export interface ILoginPayload {
  email: string;
  password: string;
}

export interface IUpdatedUserProfile {
  name?: string;
  email?: string;
  password?: string;
  phone?: string;
  profileImage?: string;
}
