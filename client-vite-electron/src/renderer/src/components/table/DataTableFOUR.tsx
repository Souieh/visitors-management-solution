import { getNestedValue } from "@/lib/other";
import { OperationStatus } from "@/types/form";
import { Stack } from "@fluentui/react";
import {
  Button,
  Card,
  MessageBar,
  MessageBarBody,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableCellLayout,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Text,
} from "@fluentui/react-components";
import {
  ArrowClockwiseFilled,
  ArrowClockwiseRegular,
  bundleIcon,
  Database48Regular,
} from "@fluentui/react-icons";
import { useEffect, useState } from "react";

const RefreshIcon = bundleIcon(ArrowClockwiseFilled, ArrowClockwiseRegular);

export interface TableColType<T> {
  key: string;
  name: string;
  fieldName: keyof T | string;
  icon?: React.ReactNode;
  minWidth?: number;
  isResizable?: boolean;
  onRender?: (item: T) => React.ReactNode;
}

export type DataTableTREEPropsType<T> = {
  columns?: TableColType<T>[];
  fetchFn?: (...args: any) => Promise<T[]>;
  NoDataText?: string;
  queries?: any;
};
const DataTableFOUR = <T extends Record<string, any>>({
  fetchFn,
  columns,
  NoDataText,
  queries,
}: DataTableTREEPropsType<T>) => {
  const [loading, setLoading] = useState<OperationStatus<T>>({
    status: "loading",
    message: "Loading data...",
  });
  const [data, setData] = useState<T[]>([]);

  const getData = async () => {
    setLoading({
      status: "loading",
      message: "Loading data...",
    });
    try {
      if (fetchFn) {
        const data = await fetchFn(queries);
        setData(data.map((i: any) => ({ ...i, key: i._id })) ?? []);
      }
      setLoading({
        status: "success",
        message: "Data fetched successfully",
      });
    } catch (err: any) {
      setLoading({
        status: "error",
        message: err.message ?? "Unknown error occured when fetching data.",
      });
    }
  };

  useEffect(() => {
    getData();
  }, []);
  if (!columns) throw new Error("columns is undefined or null");
  return (
    <Card style={{ padding: "16px 0", height: "100%" }}>
      {loading.status === "loading" ? (
        <Stack
          horizontalAlign="center"
          verticalAlign="center"
          verticalFill
          style={{ padding: 16 }}
        >
          <Spinner size="extra-large" />
        </Stack>
      ) : loading.status === "error" ? (
        <Stack
          horizontalAlign="center"
          verticalAlign="center"
          verticalFill
          tokens={{ childrenGap: 16 }}
          style={{ padding: 16 }}
        >
          <MessageBar intent="error">
            <MessageBarBody>{loading.message}</MessageBarBody>
          </MessageBar>
          <Button icon={<RefreshIcon />} appearance="subtle" onClick={getData}>
            Refresh
          </Button>
        </Stack>
      ) : data?.length > 0 ? (
        <Table
          size="small"
          aria-label="Table with small size"
          style={{ minWidth: "475px" }}
        >
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHeaderCell key={column.key}>
                  <Stack
                    horizontal
                    verticalAlign="center"
                    horizontalAlign="center"
                  >
                    <Stack.Item>{column.icon}</Stack.Item>
                    <Stack.Item grow>{column.name}</Stack.Item>
                  </Stack>
                </TableHeaderCell>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item, index) => (
              <TableRow key={item._id ?? index}>
                {columns.map((column) => (
                  <TableCell key={column.key}>
                    <TableCellLayout>
                      {column.onRender
                        ? column.onRender(item)
                        : getNestedValue(item, column.fieldName)}
                    </TableCellLayout>
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <Stack
          horizontalAlign="center"
          verticalAlign="center"
          verticalFill
          tokens={{ childrenGap: 12 }}
        >
          <Database48Regular />
          <Text size={600} weight="bold">
            {NoDataText ?? "No Data"}
          </Text>
          <Button icon={<RefreshIcon />} appearance="subtle" onClick={getData}>
            Refresh
          </Button>
        </Stack>
      )}
    </Card>
  );
};

export default DataTableFOUR;
