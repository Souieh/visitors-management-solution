import { OperationStatus } from "@/types/form";
import logToConsole from "@/utils/logger";
import { MessageBar, Spinner, Text } from "@fluentui/react-components";
import { ReactNode, useEffect, useMemo, useState } from "react";
import { RefreshButton } from "../predefined/Buttons";

export interface DocViewProps<T> {
  docId?: string;
  fetchCallBack?: () => Promise<T[]>;
  render?: (doc: T) => ReactNode;
}

const DocView = <T extends Record<string, any>>({
  docId,
  fetchCallBack,
  render,
}: DocViewProps<T>) => {
  const [loading, setLoading] = useState<OperationStatus<T>>({
    status: "loading",
    message: "Loading data...",
    data: [],
  });

  const fetchDocuments = async () => {
    setLoading({
      status: "loading",
      message: "Loading data...",
      data: [],
    });
    try {
      let data: T[] = [];
      if (fetchCallBack) data = await fetchCallBack();
      setLoading({
        status: "success",
        data: data,
      });
    } catch (error: any) {
      setLoading({
        status: "error",
        message: error.message ?? "Failed fetching data",
        data: [],
      });
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const doc = useMemo(
    () => loading.data?.find((d: T) => d._id === docId),
    [loading]
  );
  logToConsole(loading);
  if (loading.status === "loading")
    return (
      <MessageBar intent="info" icon={<Spinner size="extra-tiny" />}>
        Loading...
      </MessageBar>
    );
  if (loading.status === "error")
    return (
      <RefreshButton
        appearance="transparent"
        color="red"
        size="small"
        onClick={fetchDocuments}
      />
    );
  return <Text>{render ? render(doc) : doc?.name ?? "N/A"}</Text>;
};

export default DocView;
