import FilterForm from "@/components/form/visitor/FilterForm";
import { TableColType } from "@/components/table/DataTableFOUR";
import DateView from "@/components/usable/DateView";
import { getVisitors } from "@/lib/visitor";
import { VisitorType } from "@/types/Visitor";
import { Stack } from "@fluentui/react";
import { Avatar, Button, Text } from "@fluentui/react-components";
import {
  bundleIcon,
  ContactCardRegular,
  OpenFilled,
  OpenRegular,
  PersonFilled,
} from "@fluentui/react-icons";
import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import LoadingPage from "../loading";

const OpenIcon = bundleIcon(OpenFilled, OpenRegular);

const DataTableFOUR = lazy(() => import("@/components/table/DataTableFOUR"));

const columns: TableColType<VisitorType>[] = [
  {
    key: "col2",
    name: "Name",
    fieldName: "name",
    minWidth: 150,
    isResizable: true,
    onRender: (item) => (
      <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
        <Stack.Item>
          <Avatar icon={<PersonFilled />} size={20} />
        </Stack.Item>
        <Stack.Item>{item.name || "Unknown"}</Stack.Item>
      </Stack>
    ),
  },
  {
    key: "identification",
    name: "Identification",
    icon: <ContactCardRegular />,
    fieldName: "identification.idNumber",
    minWidth: 100,
    isResizable: true,
    onRender: (item) => (
      <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
        {item.identification?.idType || "N/A"}
        {" / "}
        {item.identification?.idNumber || "N/A"}
      </Stack>
    ),
  },
  {
    key: "Date created",
    name: "Date created",
    minWidth: 100,
    fieldName: "createdAt",
    isResizable: true,
    onRender: (item) => <DateView date={item.createdAt} />,
  },
  {
    key: "Actions",
    name: "Actions",
    fieldName: "actions",
    minWidth: 100,
    onRender: (item) => (
      <Link to={`/visitors/${item._id}`}>
        <Button size="small" icon={<OpenIcon />} appearance="transparent">
          View
        </Button>
      </Link>
    ),
  },
];

const VisitorsList = () => {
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
        <Suspense fallback={<LoadingPage />}>
          <DataTableFOUR
            filterForm={(onSuccess) => <FilterForm onSuccess={onSuccess} />}
            fetchFn={getVisitors}
            columns={columns}
          />
        </Suspense>
      </Stack.Item>
    </Stack>
  );
};

export default VisitorsList;
