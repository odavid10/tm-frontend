/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuthContext } from "../../context";
import { authService } from "../../services";

export const useRegister = () => {
  const { login } = useAuthContext();
  const navigate = useNavigate();

  const [formUser, setFormUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormUser({ ...formUser, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    if (formUser.password !== formUser.confirmPassword) {
      setErrorMessage("Las contraseñas no coinciden");
      setIsLoading(false);
      return;
    }

    try {
      const data = await authService.register({
        name: formUser.name,
        email: formUser.email,
        password: formUser.password,
      });

      login(data.token);
      navigate("/dashboard");
    } catch (error: any) {
      setErrorMessage(
        error.response?.data?.message ||
          "Error al crear la cuenta. Inténtalo de nuevo."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formUser,
    isLoading,
    errorMessage,
    setIsLoading,
    setErrorMessage,
    handleChange,
    handleSubmit,
  };
};
