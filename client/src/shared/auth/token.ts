const KEY = "access_token";

export const token = {
  get(): string | null {
    return localStorage.getItem(KEY);
  },

  set(value: string) {
    return localStorage.setItem(KEY, value);
  },

  clear() {
    return localStorage.removeItem(KEY);
  },
};
