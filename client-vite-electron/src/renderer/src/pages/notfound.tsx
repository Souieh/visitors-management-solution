import { Stack, Text } from "@fluentui/react";

const NotFound: React.FC = () => {
  return (
    <Stack
      horizontalAlign="center"
      verticalAlign="center"
      style={{ width: "100%", height: "100%" }}
    >
      <Stack
        horizontalAlign="center"
        verticalAlign="center"
        tokens={{
          childrenGap: 16,
        }}
      >
        <Text variant="xxLargePlus">404</Text>
        <Text>Page not found</Text>
      </Stack>
    </Stack>
  );
};

export default NotFound;
