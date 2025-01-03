import { Stack } from "@fluentui/react";
import { Button, Card, Text } from "@fluentui/react-components";
import { CheckmarkCircle48Regular, OpenRegular } from "@fluentui/react-icons";
import React from "react";
import { Link } from "react-router-dom";

interface ResultPageProps {}

const ResultPage: React.FC<ResultPageProps> = () => {
  return (
    <Card
      style={{
        position: "relative",
        overflow: "hidden",
        maxWidth: 600,
        margin: "auto",
      }}
    >
      <Stack
        tokens={{ childrenGap: 16 }}
        horizontalAlign="center"
        verticalAlign="center"
        style={{ padding: 48 }}
      >
        <Stack.Item>
          <CheckmarkCircle48Regular color="green" />
        </Stack.Item>
        <Stack.Item>
          <Text size={600}>Visitor successfully checked in!</Text>
        </Stack.Item>
        <Stack.Item>
          <Link to="/">
            <Button icon={<OpenRegular />} appearance="primary">
              To Menu
            </Button>
          </Link>
        </Stack.Item>
      </Stack>
    </Card>
  );
};

export default ResultPage;
