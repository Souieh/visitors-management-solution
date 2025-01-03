import { UserLoginCredentials } from "@/types/user";
import { LockClosedFilled, PersonFilled } from "@fluentui/react-icons";
import AuthForm, { FieldProp, FormProps } from "./AuthForm";

const LoginFields: FieldProp<UserLoginCredentials>[] = [
  {
    name: "username",
    label: "Username",
    type: "text",
    contentBefore: <PersonFilled />,
    validate: (value) => ({
      isValide: !!value && value.length > 4,
      message: !value
        ? "Username is required"
        : value.length < 5
        ? "Username must be >= 5"
        : null,
    }),
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    contentBefore: <LockClosedFilled />,
    validate: (value) => ({
      isValide: !!value && value.length > 7,
      message: !value
        ? "Password is required"
        : value.length < 8
        ? "Password must be >= 8"
        : null,
    }),
  },
];

const LoginForm: React.FC<FormProps<UserLoginCredentials>> = (props) => {
  return (
    <AuthForm
      {...props}
      fields={LoginFields}
      title="Log In"
      submitText="Login"
      extraBtn={{ title: "Sign Up", href: "/auth/register" }}
    />
  );
};

export default LoginForm;
