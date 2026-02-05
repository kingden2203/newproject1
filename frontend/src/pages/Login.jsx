import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = await loginUser("test@email.com", "password");

    login({
      token: data.access,
      role: data.role, // backend-controlled
    });

    navigate("/upload");
  };

  return <button onClick={handleSubmit}>Login</button>;
}
