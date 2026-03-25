import { Navigate } from "react-router";
import { token } from "../../shared/auth/token";
import type { ReactNode } from "react";

export function RequireAuth({ children }: { children: ReactNode }) {
  if (!token.get()) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
