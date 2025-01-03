import { Button, ButtonProps, Spinner } from "@fluentui/react-components";
import {
  bundleIcon,
  CheckmarkFilled,
  CheckmarkRegular,
} from "@fluentui/react-icons";
import React from "react";

import { OperationStatus } from "@/types/form";
import { IStackProps, Stack } from "@fluentui/react";
import {
  ArrowClockwise24Filled,
  ArrowClockwise24Regular,
  Dismiss24Filled,
  Dismiss24Regular,
  EraserTool24Filled,
  EraserTool24Regular,
} from "@fluentui/react-icons";

type buttonTypes = "submit" | "reset" | "cancel" | "refresh";

interface ButtonConfig {
  key: buttonTypes; // Unique key for each button
  label: string; // Text on the button
  onClick?: () => void; // Click handler
  appearance?: ButtonProps["appearance"]; // Button appearance (primary, secondary, etc.)
  hidden?: boolean; // Whether to hide the button
  disabled?: boolean; // Whether to disable the button
  icon?: React.ReactElement; // Icon for the button
}

export interface SubmitterProps {
  onSubmit?: (...args: any) => any; // Submit handler
  onReset?: (...args: any) => any; // Reset handler
  onCancel?: (...args: any) => any; // Cancel handler
  onRefresh?: (...args: any) => any; // Refresh handler
  buttonOverrides?: Partial<ButtonConfig>[]; // Optional overrides for buttons
  buttonProps?: ButtonProps; // Shared props for all buttons
  containerProps?: IStackProps;
  hiddenButtons?: buttonTypes[];
  loading?: OperationStatus<any>;
  size?: ButtonProps["size"];
}

const Submitter: React.FC<SubmitterProps> = ({
  onSubmit,
  onReset,
  onCancel,
  onRefresh,
  buttonOverrides = [],
  buttonProps,
  containerProps,
  hiddenButtons,
  loading,
}) => {
  // Define Fluent UI icons for each button
  const SubmitIcon = bundleIcon(CheckmarkFilled, CheckmarkRegular);
  const ResetIcon = bundleIcon(EraserTool24Filled, EraserTool24Regular);
  const CancelIcon = bundleIcon(Dismiss24Filled, Dismiss24Regular);
  const RefreshIcon = bundleIcon(
    ArrowClockwise24Filled,
    ArrowClockwise24Regular
  );

  const defaultButtons: ButtonConfig[] = [
    {
      key: "refresh",
      label: "Refresh",
      onClick: onRefresh,
      appearance: "subtle",
      icon: <RefreshIcon />,
    },
    {
      key: "reset",
      label: "Reset",
      onClick: onReset,
      appearance: "secondary",
      icon: <ResetIcon />,
    },
    {
      key: "cancel",
      label: "Cancel",
      onClick: onCancel,
      appearance: "outline",
      icon: <CancelIcon />,
    },
    {
      key: "submit",
      label: "Submit",
      onClick: onSubmit,
      appearance: "primary",
      icon: <SubmitIcon />,
    },
  ];

  // Merge default buttons with overrides
  const buttons = defaultButtons
    .map((defaultButton) => {
      const override = buttonOverrides.find((b) => b.key === defaultButton.key);
      return { ...defaultButton, ...override };
    })
    .filter((button) => !hiddenButtons || !hiddenButtons.includes(button.key));

  return (
    <div style={{ position: "relative", padding: 4 }}>
      <Stack
        horizontal
        tokens={{ childrenGap: 8 }}
        wrap
        horizontalAlign="end"
        {...(containerProps ?? {})}
      >
        {loading?.status === "loading" ? (
          <Stack.Item>
            <Stack
              horizontal
              tokens={{ childrenGap: 16 }}
              wrap
              horizontalAlign="center"
              verticalAlign="center"
            >
              <Spinner size="tiny" />
              {loading?.message}
            </Stack>
          </Stack.Item>
        ) : (
          buttons
            .filter((button) => !button.hidden) // Filter out hidden buttons
            .map((button) => (
              <Stack.Item key={button.key}>
                <Button
                  key={button.key}
                  {...buttonProps}
                  appearance={button.appearance || "primary"}
                  onClick={button.onClick}
                  disabled={button.disabled}
                  icon={button.icon} // Add the icon here
                  data-testid={`${button.key}-button`}
                >
                  {button.label}
                </Button>
              </Stack.Item>
            ))
        )}
      </Stack>
    </div>
  );
};

export default Submitter;
