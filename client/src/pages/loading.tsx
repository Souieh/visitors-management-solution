import { Stack } from "@fluentui/react";
import { Spinner } from "@fluentui/react-components";

const LoadingPage: React.FC = () => {
  return (
    <Stack
      horizontalAlign="center"
      verticalAlign="center"
      style={{ height: "100%", width: "100%" }}
      styles={{ root: { height: "100%", width: "100%" } }}
    >
      <Stack>
        <Spinner size="extra-large" />
      </Stack>
    </Stack>
  );
};

export default LoadingPage;
