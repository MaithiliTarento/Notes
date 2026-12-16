import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../../../lib/api/authApi";
import { useAuthStore } from "../authStore";

import Input from "../../../components/Input";
import Button from "../../../components/Button";

function LoginForm() {
  const navigate = useNavigate();

  const checkAuth = useAuthStore((state) => state.checkAuth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login({
        email,
        password,
      });

      await checkAuth();

      navigate("/notes");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Login failed",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-lg"
      >

        {/* Logo / Heading */}
        <div className="mb-8 text-center">

          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100">
            <span className="text-2xl">📝</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to continue to Recall
          </p>

        </div>


        {/* Form fields */}
        <div className="flex flex-col gap-5">

          <Input
            id="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            required
            disabled={loading}
          />

          <Input
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            required
            disabled={loading}
          />

        </div>


        {/* Error */}
        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2">
            <p className="text-sm text-red-600">
              {error}
            </p>
          </div>
        )}


        {/* Login button */}
        <div className="mt-6 flex justify-center">
          <Button
            type="submit"
            isLoading={loading}
            className="w-full"
          >
            Login
          </Button>
        </div>

      </form>

    </div>
  );
}

export default LoginForm;