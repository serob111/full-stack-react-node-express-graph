export type LoginResponse = {
  login: {
    ok: boolean;
    token?: string | null;
    userId?: string | null;
    message?: string | null;
  };
};