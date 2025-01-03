import { VisitorType } from "@/types/Visitor";
import { Stack } from "@fluentui/react";
import {
  Button,
  Card,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridRow,
  TableCellLayout,
  TableColumnDefinition,
} from "@fluentui/react-components";
import {
  bundleIcon,
  InfoRegular,
  OpenFilled,
  OpenRegular,
  PersonRegular,
} from "@fluentui/react-icons";
import { Link } from "react-router-dom";

const OpenIcon = bundleIcon(OpenFilled, OpenRegular);

interface Item extends VisitorType {
  _id: string;
}

const columns: TableColumnDefinition<Item>[] = [
  {
    columnId: "name",
    renderCell: (item) => {
      return <TableCellLayout>{item.name || "None"}</TableCellLayout>;
    },
    compare: (a, b) => {
      return a.name && b.name ? a.name?.localeCompare(b.name) : -1;
    },
    renderHeaderCell: () => {
      return (
        <TableCellLayout>
          <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 4 }}>
            <PersonRegular /> Full name
          </Stack>
        </TableCellLayout>
      );
    },
  },
  {
    columnId: "id",
    renderCell: (item) => {
      return (
        <TableCellLayout>
          {item.identification?.idType || "----"}
          {" / "}
          {item.identification?.idNumber || "----"}
        </TableCellLayout>
      );
    },
    compare: (a, b) => {
      return a.identification?.idNumber && b.identification?.idNumber
        ? a.identification?.idNumber?.localeCompare(b.identification?.idNumber)
        : -1;
    },
    renderHeaderCell: () => {
      return (
        <TableCellLayout>
          <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 4 }}>
            <InfoRegular /> Identification (Type / Number)
          </Stack>
        </TableCellLayout>
      );
    },
  },
  {
    columnId: "idType",
    renderCell: (item) => {
      return (
        <TableCellLayout>
          {item.identification?.idType || "----"}
          {" / "}
          {item.identification?.idType || "----"}
        </TableCellLayout>
      );
    },
    compare: (a, b) => {
      return a.identification?.idType && b.identification?.idType
        ? a.identification?.idType?.localeCompare(b.identification?.idType)
        : -1;
    },
    renderHeaderCell: () => {
      return (
        <TableCellLayout>
          <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 4 }}>
            <InfoRegular /> Identification (Type / Number)
          </Stack>
        </TableCellLayout>
      );
    },
  },
  {
    columnId: "actions",
    renderHeaderCell: () => null,
    renderCell: (item) => (
      <Link to={`/check-in/${item._id}`}>
        <Button icon={<OpenIcon />} appearance="transparent">
          View
        </Button>
      </Link>
    ),
    compare: () => 0,
  },
];

const DataTable = ({ data }: { data: Item[] }) => {
  return (
    <Card>
      <DataGrid
        items={data}
        columns={columns}
        sortable
        selectionMode="multiselect"
        getRowId={(item) => item._id}
        focusMode="composite"
        style={{ minWidth: "550px" }}
      >
        <DataGridHeader>
          <DataGridRow
            selectionCell={{
              checkboxIndicator: { "aria-label": "Select all rows" },
            }}
          >
            {({ renderHeaderCell }) => (
              <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
            )}
          </DataGridRow>
        </DataGridHeader>
        <DataGridBody<Item>>
          {({ item, rowId }) => (
            <DataGridRow<Item>
              key={rowId}
              selectionCell={{
                checkboxIndicator: { "aria-label": "Select row" },
              }}
            >
              {({ renderCell }) => (
                <DataGridCell>{renderCell(item)}</DataGridCell>
              )}
            </DataGridRow>
          )}
        </DataGridBody>
      </DataGrid>
    </Card>
  );
};

export default DataTable;
