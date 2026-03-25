import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { login, register } from "../api";
import { token } from "../../../shared/auth/token";
import { Input } from "../../../shared/ui/Input";
import { Button } from "../../../shared/ui/Button";
import { Card } from "../../../shared/ui/Card";

export function RegisterPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const reg = useMutation({
    mutationFn: async () => {
      await register(email, password);
      return login(email, password);
    },
    onSuccess: (data) => {
      token.set(data.accessToken);
      nav("/", { replace: true });
    },
  });

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-semibold mb-4">Register</h1>
      <Card>
        <div className="space-y-3">
          <div>
            <label>Email</label>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label>Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {reg.isError && (
            <p className="text-red-500 text-sm">{String(reg.error)}</p>
          )}
          <Button onClick={() => reg.mutate()} disabled={reg.isPending}>
            {reg.isPending ? "Creating account..." : "Register"}
          </Button>
          <p className="text-sm">
            Already have an account?{" "}
            <Link className="underline" to="/login/login">
              Login
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}
