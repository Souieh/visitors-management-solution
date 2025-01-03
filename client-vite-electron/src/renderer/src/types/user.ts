export interface User {
  _id: string;
  name: string;
  username: string;
  userType?: string;
  token: string;
  createdAt: string;
  updatedAt: string;
  [key: string]: any; // Extendable for additional user fields
}
export interface UserSignUpCredentials
  extends Pick<
    User,
    "username" | "password" | "name" | "userType" | "password"
  > {
  confirmPassword?: string;
}
export interface UserLoginCredentials
  extends Pick<User, "username" | "password"> {
  rememberMe?: boolean;
}

export type UserResponse = User[];
