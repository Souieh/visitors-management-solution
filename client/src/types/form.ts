import { SubmitterProps } from "@/components/usable/Submitter";
import { ComboboxProps } from "@fluentui/react-components";
import { ResultProps } from "./result";

export type OperationStatus<T> = {
  name?: string;
  status?: "loading" | "ready" | "error" | "success" | null;
  message?: string;
  data?: T | any;
  options?: any;
};

export type inputType =
  | "input"
  | "group"
  | "combobox"
  | "time"
  | "date"
  | "number"
  | "visitor"
  | "host";

export type optionType = string | { value: string; text: string };

export interface CustomFieldType<T> {
  name: keyof T | keyof T[keyof T]; // Top-level or nested field names
  label: string;
  type: inputType; // Form input type
  placeholder?: string;
  required?: boolean;
  fields?: CustomFieldType<T[keyof T]>[]; // Recursive definition for nested fields
  options?: optionType[]; // For dropdowns or selection inputs
  style?: React.CSSProperties;
}

export interface CustomFormProps<T> {
  fieldsConfig: CustomFieldType<T | any>[]; // Fields configuration for the form
  validator?: (values: T | any) => { [key: string]: string | null };
  callBack?: (data: T | any) => Promise<T | any>;
  title?: string;
  onSuccess?: (data: T | any) => void; // Callback on form success
  onCancel?: () => void; // Callback on form cancel
  extra?: React.ReactNode; // Extra content in the form
  initialValues: T; // Initial values for the form
  resultPageProps?: ResultProps;
  containerStyle?: React.CSSProperties;
  hiddenButtons?: SubmitterProps["hiddenButtons"];
  size?: SubmitterProps["size"];
  extraData?: any;
}

export interface DocSelectProps<T>
  extends Omit<ComboboxProps, "onOptionSelect"> {
  fetchCallBack: () => Promise<T[]>;
  onOptionSelect: (value?: string) => void;
  placeholder?: string;
  render?: (d: T) => string;
  whileSelectedRender?: (d?: T) => React.ReactNode;
  docMapper?: (d: T) => any;
  options?: any;
}
