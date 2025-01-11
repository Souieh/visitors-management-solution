import { CardProps } from "@fluentui/react-components";

export type StatusType = "success" | "error" | "loading" | "info" | "warning";

export interface ResultProps {
  status?: StatusType;
  title?: string;
  message?: string;
  extra?: React.ReactNode;
  icon?: React.ReactNode;
  containerProps?: CardProps;
}
