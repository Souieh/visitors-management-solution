"use client";
import { Stack } from "@fluentui/react";
import { Avatar, Text } from "@fluentui/react-components";
import { BrainFilled } from "@fluentui/react-icons";

const AppBanner = () => {
  return (
    <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
      <Avatar icon={<BrainFilled />} />
      <Text size={600} weight="semibold">
        Reception
      </Text>
    </Stack>
  );
};

export default AppBanner;
