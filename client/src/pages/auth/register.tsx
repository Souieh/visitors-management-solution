import SignUpForm from "@/components/form/Auth/SignUpForm";
import { registerUser } from "@/lib/auth"; // Assuming you have an API for user registration
import { OperationStatus } from "@/types/form";
import { User, UserSignUpCredentials } from "@/types/user";
import logToConsole from "@/utils/logger";
import { Stack } from "@fluentui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const RegisterPage = () => {
  const [loading, setLoading] = useState<OperationStatus<User>>({
    status: "loading",
    message: "",
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignupSubmit = async (userCredentials: UserSignUpCredentials) => {
    setLoading({
      status: "loading",
      message: "",
    });
    try {
      const user = await registerUser(userCredentials); // API call for registration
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
    <div style={{ width: "300px", margin: "auto" }}>
      <Stack tokens={{ childrenGap: 16 }}>
        <h2 style={{ textAlign: "center" }}>ONIL - Visitors Log</h2>
        <SignUpForm onSubmit={handleSignupSubmit} formStatus={loading} />
      </Stack>
    </div>
  );
};

export default RegisterPage;
