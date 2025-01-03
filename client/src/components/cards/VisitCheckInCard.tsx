import { VisitorPageHeader } from "@/pages/visitors/VisitorPage";
import { VisitCheckInType } from "@/types/Visitor"; // Assuming your type is stored here
import { Stack } from "@fluentui/react";
import { Card, Text } from "@fluentui/react-components";
import React from "react";
import VisitorView from "../display/VisitorView";

interface VisitCheckInCardProps {
  data: VisitCheckInType;
}

const VisitCheckInCard: React.FC<VisitCheckInCardProps> = ({ data }) => {
  const { visitorId, purpose, date, checkIn } = data;

  // Format dates
  const formattedDate = date
    ? new Date(date).toLocaleDateString()
    : "Not available";
  return (
    <Card
      style={{ width: "100%", padding: 16, boxShadow: "none", border: "none" }}
    >
      <Stack
        horizontal
        tokens={{ childrenGap: 8 }}
        style={{ padding: "12px 0", width: "100%" }}
        wrap
      >
        <Stack.Item grow style={{ width: "100%" }}>
          <VisitorView
            docId={visitorId}
            render={(doc) => (
              <VisitorPageHeader
                containerStyle={{ boxShadow: "none", border: "none" }}
                data={doc}
              />
            )}
          />
        </Stack.Item>
        <Stack.Item grow>
          <Text>
            <strong>Date:</strong> {formattedDate}
          </Text>
        </Stack.Item>
        <Stack.Item grow>
          <Text>
            <strong>Check-In:</strong> {checkIn}
          </Text>
        </Stack.Item>
        <Stack.Item grow style={{ width: "100%" }}>
          <Text>
            <strong>Purpose:</strong> {purpose || "Not specified"}
          </Text>
        </Stack.Item>
      </Stack>
    </Card>
  );
};

export default VisitCheckInCard;
