import { useMessage } from "@/components/feedback/useMessage";
import { OperationStatus } from "@/types/form";
import { Stack } from "@fluentui/react";
import {
  Button,
  Card,
  Divider,
  Field,
  Input,
  InputProps,
  MessageBar,
  Spinner,
} from "@fluentui/react-components"; // Fluent UI v9 components
import React, { ChangeEvent, useState } from "react";
import { Link } from "react-router-dom";

// Define FieldProp Interface
export interface FieldProp<T>
  extends Omit<InputProps, "name" | "label" | "type"> {
  name: keyof T;
  label: string;
  type: InputProps["type"];
  validate?: (value: T[keyof T]) => {
    isValide: Boolean;
    message?: string | null;
  };
}

export interface FormProps<T> {
  values?: T;
  onSubmit: (user: T) => void;
  formStatus: OperationStatus<T>;
}
// Define AuthFormProps Interface
export interface AuthFormProps<T> extends FormProps<T> {
  title: string;
  submitText?: string;
  extraBtn?: { title: string; href: string };
  fields: FieldProp<T>[];
}

// Define ValidationResult Type
export type ValidationResult<T> = {
  [key in keyof T]?: {
    isValide?: boolean;
    message?: string | null;
    touched?: boolean;
  };
};

// AuthForm Component
const AuthForm = <T extends Record<string, any>>({
  title,
  submitText,
  extraBtn,
  fields,
  values: initialValues,
  onSubmit,
  formStatus,
}: AuthFormProps<T>) => {
  const [values, setValues] = useState<T>(initialValues || ({} as T));
  const [validationResult, setValidationResult] = useState<ValidationResult<T>>(
    {}
  );
  const { msgApi, msgCtx } = useMessage();

  const handleBlur = (fieldName: keyof T) => {
    setValidationResult((prev) => ({
      ...prev,
      [fieldName]: { ...(prev[fieldName] || {}), touched: true },
    }));
  };

  const ValidateField = (fieldName: keyof T, value: T[keyof T]) => {
    const validate = fields?.find(
      (field) => field.name === fieldName
    )?.validate;
    if (validate) {
      setValidationResult((prev) => ({
        ...prev,
        [fieldName]: {
          ...validate(value),
          touched: true,
        },
      }));
    }
  };

  const validateForm = (): ValidationResult<T> => {
    const vr: ValidationResult<T> = validationResult;
    fields.forEach(({ name, validate }) => {
      if (validate) {
        vr[name] = {
          ...vr[name],
          ...validate(values[name]),
          touched: true,
        };
      }
    });
    setValidationResult(vr);
    return vr;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    ValidateField(name as keyof T, value as T[keyof T]);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formErrors = validateForm();

    const hasErrors = Object.values(formErrors).some(
      (result) => !result?.isValide
    );
    if (!hasErrors) {
      onSubmit(values); // Call the onSubmit handler passed from the parent
    } else {
      msgApi.error("Please check your fields.");
    }
  };
  return (
    <Card style={{ position: "relative", overflow: "hidden", width: 350 }}>
      <form onSubmit={handleSubmit}>
        <Stack tokens={{ childrenGap: 16 }} verticalAlign="stretch">
          <Stack.Item grow>
            <h2 style={{ textAlign: "center" }}>{title}</h2>
          </Stack.Item>
          <Stack.Item grow>{msgCtx}</Stack.Item>
          {formStatus.status === "error" && (
            <Stack.Item grow>
              <MessageBar
                intent={formStatus.status || "info"}
                style={{ paddingInline: 8 }}
              >
                {formStatus.message}
              </MessageBar>
            </Stack.Item>
          )}
          {fields.map(({ label, name, type, ...field }, index) => (
            <Stack.Item key={index} grow>
              <Field
                label={label}
                required
                validationState={
                  validationResult[name]?.touched
                    ? validationResult[name]?.isValide
                      ? "success"
                      : "error"
                    : "none"
                }
                validationMessage={
                  validationResult[name]?.touched
                    ? validationResult[name]?.message
                    : null
                }
                size="large"
              >
                <Input
                  {...field}
                  type={type}
                  name={name as string}
                  value={(values[name] as string) || ""}
                  onChange={handleChange}
                  onBlur={() => handleBlur(name)}
                  size="large"
                />
              </Field>
            </Stack.Item>
          ))}
          <Stack.Item grow>
            <Button
              appearance="primary"
              type="submit"
              onClick={handleSubmit}
              style={{ width: "100%" }}
              size="large"
            >
              {submitText}
            </Button>
          </Stack.Item>
          <Divider>OR</Divider>
          <Stack.Item grow>
            <Link to={extraBtn?.href || ""}>
              <Button style={{ width: "100%" }} size="large">
                {extraBtn?.title}
              </Button>
            </Link>
          </Stack.Item>
        </Stack>
      </form>
      {formStatus.status === "loading" && (
        <div className="overlay">
          <Spinner size="medium" />
        </div>
      )}
    </Card>
  );
};

export default AuthForm;
