import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { login } from "../api";
import { token } from "../../../shared/auth/token";
import { Input } from "../../../shared/ui/Input";
import { Button } from "../../../shared/ui/Button";
import { Card } from "../../../shared/ui/Card";

export function LoginPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const log = useMutation({
    mutationFn: () => login(email, password),
    onSuccess: (data) => {
      token.set(data.accessToken);
      nav("/", { replace: true });
    },
  });

  return (
    <div className="max-w-md mx-auto mt-10">
        <h1 className="text-2xl font-semibold mb-4">Login</h1>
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
          {log.isError && <p>{String(log.error)}</p>}
          <Button onClick={() => log.mutate()} disabled={log.isPending}>
            {log.isPending ? "Logging in..." : "Login"}
          </Button>
          <p>
            no account? <Link className="underline" to="/login/register">Register</Link>
          </p>
        </div>
      </Card>
    </div>
  );
}
