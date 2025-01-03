import { OperationStatus } from "@/types/form";
import { VisitorType } from "@/types/Visitor";
import {
  DetailsList,
  DetailsListLayoutMode,
  IColumn,
  SelectionMode,
  Stack,
} from "@fluentui/react";
import {
  Button,
  Card,
  MessageBar,
  MessageBarBody,
  Spinner,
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

export interface colType<T> extends IColumn {
  onRender: (item: T) => React.ReactNode;
}

export type DataTableTREEPropsType<T> = {
  columns?: colType<T>[];
  fetchFn?: () => Promise<T[]>;
};
const DataTableTREE = ({
  fetchFn,
  columns,
}: DataTableTREEPropsType<VisitorType>) => {
  const [loading, setLoading] = useState<OperationStatus<VisitorType>>({
    status: "loading",
    message: "Loading data...",
  });
  const [data, setData] = useState<VisitorType[]>([]);

  const getData = async () => {
    setLoading({
      status: "loading",
      message: "Loading data...",
    });
    try {
      if (fetchFn) {
        const data = await fetchFn();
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
  return (
    <Card style={{ padding: 0, height: "100%" }}>
      {loading.status === "loading" ? (
        <Stack horizontalAlign="center" verticalAlign="center" verticalFill>
          <Spinner size="extra-large" />
        </Stack>
      ) : loading.status === "error" ? (
        <Stack
          horizontalAlign="center"
          verticalAlign="center"
          verticalFill
          tokens={{ childrenGap: 16 }}
        >
          <MessageBar intent="error">
            <MessageBarBody>{loading.message}</MessageBarBody>
          </MessageBar>
          <Button icon={<RefreshIcon />} appearance="subtle" onClick={getData}>
            Refresh
          </Button>
        </Stack>
      ) : data?.length > 0 ? (
        <DetailsList
          columns={columns}
          items={data}
          layoutMode={DetailsListLayoutMode.justified}
          selectionMode={SelectionMode.multiple}
        />
      ) : (
        <Stack
          horizontalAlign="center"
          verticalAlign="center"
          verticalFill
          tokens={{ childrenGap: 12 }}
        >
          <Database48Regular />
          <Text size={600} weight="bold">
            No visitor registered
          </Text>
          <Button icon={<RefreshIcon />} appearance="subtle" onClick={getData}>
            Refresh
          </Button>
        </Stack>
      )}
    </Card>
  );
};

export default DataTableTREE;
