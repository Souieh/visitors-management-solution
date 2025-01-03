import VisitorView from "@/components/display/VisitorView";
import DataTableFOUR, { TableColType } from "@/components/table/DataTableFOUR";
import { getCheckIn } from "@/lib/visitor";
import { VisitCheckInType } from "@/types/Visitor";
import { Stack } from "@fluentui/react";
import { Avatar, Button, Text } from "@fluentui/react-components";
import {
  bundleIcon,
  OpenFilled,
  OpenRegular,
  PersonFilled,
  TimerRegular,
} from "@fluentui/react-icons";
import { Link } from "react-router-dom";

const OpenIcon = bundleIcon(OpenFilled, OpenRegular);

const columns: TableColType<VisitCheckInType>[] = [
  {
    key: "Visitor",
    name: "Visitor",
    fieldName: "visitorId",
    isResizable: true,
    onRender: (item) => (
      <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
        <Stack.Item>
          <Avatar icon={<PersonFilled />} size={20} />
        </Stack.Item>
        <Stack.Item>
          <VisitorView docId={item.visitorId} />{" "}
        </Stack.Item>
      </Stack>
    ),
  },
  {
    key: "Check-in Hour",
    name: "Check-in Hour",
    icon: <TimerRegular />,
    fieldName: "checkIn",
    isResizable: true,
  },
  {
    key: "Check-in Date",
    name: "Check-in Date",
    fieldName: "date",
    isResizable: true,
  },
  {
    key: "Actions",
    name: "Actions",
    fieldName: "actions",
    minWidth: 100,
    onRender: (item) => (
      <Link to={`/check-in/${item._id}`}>
        <Button size="small" icon={<OpenIcon />} appearance="transparent">
          View
        </Button>
      </Link>
    ),
  },
];

const CheckInListPage = () => {
  return (
    <Stack
      styles={{
        root: {
          height: "100%",
          width: "100%",
          padding: 16,
        },
      }}
      tokens={{ childrenGap: 16 }}
    >
      <Stack.Item style={{ paddingInlineStart: 24 }}>
        <Text size={700}>Visitors</Text>
      </Stack.Item>
      <Stack.Item
        verticalFill
        styles={{
          root: {
            flex: 1,
          },
        }}
      >
        <DataTableFOUR fetchFn={getCheckIn} columns={columns} />
      </Stack.Item>
    </Stack>
  );
};

export default CheckInListPage;
