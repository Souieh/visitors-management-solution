import { VisitorType } from "@/types/Visitor";
import {
  DetailsList,
  DetailsListLayoutMode,
  IColumn,
  SelectionMode,
  Stack,
} from "@fluentui/react";
import { Avatar, Button, Card } from "@fluentui/react-components";
import {
  bundleIcon,
  Open16Filled,
  Open16Regular,
  PersonFilled,
} from "@fluentui/react-icons";
import { Link } from "react-router-dom";

const OpenIcon = bundleIcon(Open16Filled, Open16Regular);

interface Item extends VisitorType {
  _id: string;
}

const DataTableTwo = ({ data }: { data: Item[] }) => {
  const columns: IColumn[] = [
    {
      key: "col2",
      name: "Name",
      iconName: "Person",
      fieldName: "personalInfo.fullName",
      minWidth: 150,
      isResizable: true,
      onRender: (item: VisitorType) => (
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 16 }}>
          <Avatar icon={<PersonFilled />} size={20} />
          {item.name || "Unknown"}
        </Stack>
      ),
    },
    {
      key: "col3",
      name: "ID Number",
      minWidth: 100,
      isResizable: true,
      onRender: (item: VisitorType) => item.identification?.idNumber ?? "N/A",
    },
    {
      key: "col4",
      name: "ID Type",
      minWidth: 100,
      isResizable: true,
      onRender: (item: VisitorType) => item.identification?.idType ?? "N/A",
    },

    {
      key: "col7",
      name: "Actions",
      fieldName: "actions",
      minWidth: 100,
      onRender: (item: Item) => (
        <Link to={`/check-in/${item._id}`}>
          <Button size="small" icon={<OpenIcon />} appearance="subtle">
            View
          </Button>
        </Link>
      ),
    },
  ];
  return (
    <Card style={{ padding: 0 }}>
      <DetailsList
        columns={columns}
        items={data}
        layoutMode={DetailsListLayoutMode.justified}
        selectionMode={SelectionMode.multiple}
      />
    </Card>
  );
};

export default DataTableTwo;
