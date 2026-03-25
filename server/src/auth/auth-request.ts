export type AuthUser = {
  userId: string;
  email: string;
};

export type AuthRequest = {
  user: AuthUser;
};
