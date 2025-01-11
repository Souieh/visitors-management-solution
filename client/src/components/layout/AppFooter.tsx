"use client";
import { Stack } from "@fluentui/react";
import { Link } from "@fluentui/react-components";

const AppFooter = () => {
  return (
    <Stack
      verticalAlign="center"
      horizontalAlign="center"
      style={{ padding: 8 }}
    >
      <Link>Copy rights reserved @ 2024</Link>
    </Stack>
  );
};

export default AppFooter;
