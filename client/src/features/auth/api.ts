import { http } from "../../shared/api/http";

export type LoginResponse = { accessToken: string };

export function login(email: string, password: string) {
  return http<LoginResponse>("/auth/login", {
    method: "POST",
    json: { email, password },
  });
}

export function register(email: string, password: string) {
  return http<{ userId: string; email: string }>("/auth/register", {
    method: "POST",
    json: { email, password },
  });
}
