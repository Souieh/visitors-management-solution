import { CustomFormProps } from "@/types/form";
import {
  getTheme,
  IButtonStyles,
  IconButton,
  Stack,
  Theme,
} from "@fluentui/react";
import { Text } from "@fluentui/react-components";
import {
  FluentIcon,
  PersonAdd32Regular,
  PersonAvailable32Light,
} from "@fluentui/react-icons";
import { default as React } from "react";

interface CardLink {
  key: KeyType | string | number;
  title?: string | null;
  onClick?: any;
  Icon?: FluentIcon | null;
  color?: string | null;
}

const buttonStyles = (
  color: string | undefined | null,
  theme: Theme
): IButtonStyles => ({
  root: {
    width: "100%",
    height: "100%",
    transition: "transform 0.2s,color 0.3s,backgroundColor 0.3s,opacity 0.2s",
    backdropFilter: "blur(10px)",
    backgroundColor: color ?? "rgba(255, 255, 255, 0.7)",
    color: "#fff",
    borderRadius: 4,
    border: `1px solid ${color ?? "rgba(255, 255, 255, 0.7)"}`,
    boxShadow: theme.effects.elevation8,
  },
  rootHovered: {
    color: color ?? "rgba(255, 255, 255, 0.7)",
    transform: "scale(1.02)",
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    border: `1px solid ${color ?? "rgba(255, 255, 255, 0.7)"}`,
    boxShadow: theme.effects.elevation16,
  },
  rootPressed: {
    color: color ?? "rgba(255, 255, 255, 0.7)",
    opacity: 0.8,
    transform: "scale(1)",
    backgroundColor: "rgba(255, 255, 255, 0.0)",
    border: `2px solid ${color ?? "rgba(255, 255, 255, 0.7)"}`,
    boxShadow: theme.effects.elevation8,
  },
});

const VisitorSelect: React.FC<CustomFormProps<number>> = ({ onSuccess }) => {
  // Validate form data using Validator class

  const theme = getTheme();

  const buttons: CardLink[] = [
    {
      key: "1.",
      title: "Add New Visitor",
      onClick: () => onSuccess && onSuccess(1),
      color: "#03a9f4",
      Icon: PersonAdd32Regular,
    },
    {
      key: "1.",
      title: "The visitor already registred",
      onClick: () => onSuccess && onSuccess(2),
      color: "#009688",
      Icon: PersonAvailable32Light,
    },
  ];
  return (
    <Stack
      horizontal
      horizontalAlign="center"
      verticalAlign="center"
      verticalFill
      tokens={{ childrenGap: 12 }}
    >
      {buttons.map((button) => (
        <IconButton styles={buttonStyles(button.color, theme)}>
          <Stack
            key={button.key}
            verticalAlign="center"
            horizontalAlign="center"
            styles={{
              root: {
                minWidth: 100,
                padding: 16,
                position: "relative",
              },
            }}
            tokens={{ childrenGap: 16 }}
            onClick={button.onClick}
          >
            {button.Icon && <button.Icon />}
            <Text size={600} align="center">
              {button.title}
            </Text>
          </Stack>
        </IconButton>
      ))}
    </Stack>
  );
};

export default VisitorSelect;
