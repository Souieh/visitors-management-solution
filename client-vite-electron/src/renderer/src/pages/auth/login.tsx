import LoginForm from "@/components/form/Auth/LoginForm";
import { loginUser } from "@/lib/auth";
import { OperationStatus } from "@/types/form";
import { UserLoginCredentials } from "@/types/user";
import logToConsole from "@/utils/logger";
import { Stack } from "@fluentui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const LoginPage = () => {
  const [loading, setLoading] = useState<OperationStatus<any>>({
    status: "loading",
    message: "",
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignupSubmit = async (userCredentials: UserLoginCredentials) => {
    setLoading({
      status: "loading",
      message: "",
    });
    try {
      const user = await loginUser(userCredentials); // API call for registration
      navigate("/"); // Redirect to sign-in page
      login(user);
      logToConsole(user);
    } catch (error: any) {
      setLoading({
        status: "error",
        message: error?.message || "Login failed: Uknown error",
      });
    }
  };
  useEffect(() => {
    setLoading({ status: "ready", message: "" });
  }, []);

  useEffect(() => {
    const tId = setTimeout(() => {
      setLoading({ status: "ready", message: "" });
    }, 5000);
    return () => clearTimeout(tId);
  }, [loading]);
  return (
    <Stack
      tokens={{ childrenGap: 16 }}
      verticalAlign="center"
      horizontalAlign="center"
      style={{ maxWidth: "400px", height: "100%", margin: "auto" }}
    >
      <h2 style={{ textAlign: "center" }}>ONIL - Visitors Log</h2>
      <LoginForm onSubmit={handleSignupSubmit} formStatus={loading} />
    </Stack>
  );
};

export default LoginPage;
