/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuthContext } from "../../context";
import { authService } from "../../services";

export const useLogin = () => {
  const { login } = useAuthContext();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const data = await authService.login({ email, password });

      login(data.token);

      navigate("/dashboard");
    } catch (error: any) {
      setErrorMessage(
        error.response?.data?.message || "Ocurrió un error al iniciar sesión"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    password,
    isLoading,
    errorMessage,
    handleSubmit,
    setEmail,
    setPassword,
    setIsLoading,
    setErrorMessage,
  };
};
