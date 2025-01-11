import { getNestedValue } from "@/lib/other";
import { OperationStatus } from "@/types/form";
import { Stack } from "@fluentui/react";
import {
  Card,
  CardHeader,
  MessageBar,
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
import { Database48Regular } from "@fluentui/react-icons";
import { ReactNode, useEffect, useState } from "react";
import { RefreshButton } from "../predefined/Buttons";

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
  title?: string;
  columns: TableColType<T | any>[];
  fetchFn?: (...args: any) => Promise<T[]>;
  noDataRender?: any;
  queries?: any;
  extra?: ReactNode;
  filterForm?: (props: any) => ReactNode;
};

const DataTableFOUR = <T extends Record<string, any>>({
  title = "Data Table",
  fetchFn,
  columns,
  noDataRender,
  queries,
  extra,
  filterForm,
}: DataTableTREEPropsType<T>) => {
  const [loading, setLoading] = useState<OperationStatus<T>>({
    status: "loading",
    message: "Loading data...",
    options: {},
  });
  const [data, setData] = useState<T[]>([]);

  const getData = async () => {
    setLoading({ status: "loading", message: "Loading data..." });
    try {
      if (fetchFn) {
        const result = await fetchFn(queries);
        setData(result?.map((i: any) => ({ ...i, key: i._id })) ?? []);
        setLoading({ status: "success", message: "Data fetched successfully" });
      }
    } catch (err: any) {
      setLoading({
        status: "error",
        message: err?.message || "Unknown error occurred while fetching data.",
      });
    }
  };

  const setOption = (o: any) => setLoading((prev) => ({ ...prev, options: o }));

  useEffect(() => {
    getData();
  }, []);

  if (!columns)
    throw new Error("Columns are required for the DataTableFOUR component");

  const commonPaddingStyle = { padding: 16 };

  return (
    <Stack tokens={{ childrenGap: 16 }}>
      {filterForm && <Stack.Item>{filterForm(setOption)}</Stack.Item>}
      <Stack.Item>
        <Card style={{ padding: "16px 0", height: "100%" }}>
          <CardHeader
            header={
              <Stack horizontal style={{ paddingInline: 16, width: "100%" }}>
                <Stack.Item grow>{title}</Stack.Item>
                <Stack.Item>{extra}</Stack.Item>
                <Stack.Item>
                  <RefreshButton
                    size="small"
                    appearance="subtle"
                    onClick={getData}
                  />
                </Stack.Item>
              </Stack>
            }
          />
          {loading.status === "loading" ? (
            <Stack
              horizontalAlign="center"
              verticalAlign="center"
              verticalFill
              style={commonPaddingStyle}
            >
              <Spinner size="extra-large" />
            </Stack>
          ) : loading.status === "error" ? (
            <Stack
              horizontalAlign="center"
              verticalAlign="center"
              verticalFill
              tokens={{ childrenGap: 16 }}
              style={commonPaddingStyle}
            >
              <MessageBar intent="error">{loading.message}</MessageBar>
              <RefreshButton
                size="small"
                appearance="subtle"
                onClick={getData}
              />
            </Stack>
          ) : data.length > 0 ? (
            <Table
              size="small"
              aria-label="Data Table"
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
                        {column.icon && <Stack.Item>{column.icon}</Stack.Item>}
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
          ) : !noDataRender ? (
            <Stack
              horizontalAlign="center"
              verticalAlign="center"
              verticalFill
              tokens={{ childrenGap: 12 }}
            >
              <Database48Regular />
              <Text size={600} weight="bold">
                No Data
              </Text>
              <RefreshButton
                size="small"
                appearance="subtle"
                onClick={getData}
              />
            </Stack>
          ) : (
            noDataRender()
          )}
        </Card>
      </Stack.Item>
    </Stack>
  );
};

export default DataTableFOUR;
