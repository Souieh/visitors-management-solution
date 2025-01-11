import { ResultProps, StatusType } from "@/types/result";
import { Stack } from "@fluentui/react";
import { Card, Spinner, Text } from "@fluentui/react-components";
import {
  CheckmarkCircle48Regular,
  Dismiss48Regular,
  Info48Regular,
  Warning48Regular,
} from "@fluentui/react-icons";
import React from "react";

const statusIcons: { [key in StatusType]: React.ReactNode } = {
  success: <CheckmarkCircle48Regular color="green" />,
  error: <Dismiss48Regular color="red" />,
  loading: <Spinner color="blue" />,
  info: <Info48Regular color="blue" />,
  warning: <Warning48Regular color="yellow" />,
};

const Result: React.FC<ResultProps> = ({
  status = "info",
  icon,
  title,
  message,
  extra,
  containerProps,
}) => {
  return (
    <Card
      {...(containerProps ?? {})}
      style={{
        position: "relative",
        overflow: "hidden",
        maxWidth: 600,
        margin: "auto",
        ...(containerProps?.style ?? {}),
      }}
    >
      <Stack
        tokens={{ childrenGap: 16 }}
        horizontalAlign="center"
        verticalAlign="center"
        style={{ padding: 48 }}
      >
        <Stack.Item>{icon ?? statusIcons[status]}</Stack.Item>
        <Stack.Item>
          <Text size={600}>{title ?? status}</Text>
        </Stack.Item>
        <Stack.Item>
          <Text size={400}>{message}</Text>
        </Stack.Item>
        <Stack.Item>{extra}</Stack.Item>
      </Stack>
    </Card>
  );
};

export default Result;
