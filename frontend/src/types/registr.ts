export type RegisterResponse = {
  register: {
    ok: boolean;
    token?: string | null;
    userId?: string | null;
    message?: string | null;
  };
};