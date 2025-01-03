import { getVisitorById } from "@/lib/visitor";
import { OperationStatus } from "@/types/form";
import { VisitorType } from "@/types/Visitor";
import { Stack } from "@fluentui/react";
import {
  Avatar,
  Card,
  CardHeader,
  Divider,
  Text,
} from "@fluentui/react-components";
import React, { useEffect, useState } from "react";
import { RefreshButton } from "../predefined/Buttons";
import Result from "../usable/Result";

interface VisitorDetailsProps {
  visitorId: VisitorType["_id"];
}

const VisitorDetails: React.FC<VisitorDetailsProps> = ({ visitorId }) => {
  const [operation, setOperation] = useState<OperationStatus<VisitorType>>({
    status: "loading",
    message: "Loading...",
  });
  const {
    name,
    identification,
    contact,
    company,
    photoUrl,
    metadata,
    createdAt,
    updatedAt,
  } = operation.data ?? {};

  const Load = async () => {
    if (!visitorId) {
      return setOperation({ status: "error", message: "Visitor not found" });
    }
    try {
      const data = await getVisitorById(visitorId);
      setOperation({ status: "success", data });
    } catch (err: any) {
      setOperation({ status: "error", message: err.message ?? "Uknow error" });
    }
  };

  useEffect(() => {
    Load();
  }, []);

  if (operation.status === "loading") {
    return <div>Loading...</div>;
  }
  if (operation.status === "error") {
    return (
      <Result
        title={operation.message}
        extra={<RefreshButton appearance="primary" />}
      />
    );
  }
  return (
    <Card>
      <CardHeader header={"Basic Information"} />
      <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
        <Avatar
          image={{ src: photoUrl || "https://via.placeholder.com/100" }}
          name={name}
          size={64}
        />
        <Stack>
          <Text weight="semibold" size={500}>
            {name}
          </Text>
          <Text size={300} style={{ color: "gray" }}>
            {company || "No company specified"}
          </Text>
        </Stack>
      </Stack>
      <Divider />
      <CardHeader header={"Visitor's Identification"} />
      {/* Details Section */}{" "}
      <Stack>
        <Text size={300}>
          <b>Type:</b> {identification.idType}
        </Text>
        <Text size={300}>
          <b>Number:</b> {identification.idNumber}
        </Text>
      </Stack>
      <Divider />
      <CardHeader header={"Visitor's Contact Information"} />
      <Stack>
        <Text size={300}>
          <b>Phone:</b> {contact.phone || "No phone provided"}
        </Text>
        <Text size={300}>
          <b>Email:</b> {contact.email || "No email provided"}
        </Text>
      </Stack>
      <Divider />
      <CardHeader header={"Additional Details"} />
      <Stack>
        <Text size={300}>
          <b>Created At:</b> {new Date(createdAt).toLocaleString()}
        </Text>
        {updatedAt && (
          <Text size={300}>
            <b>Updated At:</b> {new Date(updatedAt).toLocaleString()}
          </Text>
        )}
      </Stack>
      <Stack tokens={{ childrenGap: 16 }}>
        {/* Details Section */}

        {metadata && Object.keys(metadata).length > 0 && (
          <Stack>
            <Text weight="semibold" size={400}>
              Metadata
            </Text>
            {Object.entries(metadata).map(([key, value]) => (
              <Text key={key} size={300}>
                <b>{key}:</b> {String(value)}
              </Text>
            ))}
          </Stack>
        )}
      </Stack>
    </Card>
  );
};

export default VisitorDetails;
