import { UserSignUpCredentials } from "@/types/user";
import {
  LockClosedFilled,
  PenFilled,
  PersonFilled,
} from "@fluentui/react-icons";
import AuthForm, { FieldProp, FormProps } from "./AuthForm";

const SignUpFields: FieldProp<UserSignUpCredentials>[] = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    contentBefore: <PenFilled />,
    validate: (value) => ({
      isValide: !!value && value.length > 3,
      message: !value
        ? "Full name is required"
        : value.length < 3
        ? "Full name must be > 2"
        : null,
    }),
  },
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
        ? "Username must be > 4"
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
        ? "Password must be > 7"
        : null,
    }),
  },
];
const SignUpForm: React.FC<FormProps<UserSignUpCredentials>> = (props) => {
  return (
    <AuthForm
      {...props}
      fields={SignUpFields}
      title="Sign Up"
      submitText="Sign Up"
      extraBtn={{ title: "Log in", href: "/auth/login" }}
    />
  );
};

export default SignUpForm;
