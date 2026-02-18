export type AuthPayload = {
  ok: boolean;
  token?: string;
  userId?: string;
  message?: string;
};

export type SignupInput = {
  email: string;
  password: string;
};

export type LoginInput = {
  email: string;
  password: string;
};
