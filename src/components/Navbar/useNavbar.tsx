import { useNavigate } from "react-router-dom";

import { useAuthContext } from "../../context";

export const useNavbar = () => {
  const { logout } = useAuthContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return { handleLogout };
};
