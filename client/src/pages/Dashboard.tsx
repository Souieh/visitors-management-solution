import VisitorView from "@/components/display/VisitorView";
import CheckOutForm from "@/components/form/visitor/CheckOutForm";
import { TableColType } from "@/components/table/DataTableFOUR";
import Result from "@/components/usable/Result";
import { getCheckIn, getVisitors } from "@/lib/visitor";
import { OperationStatus } from "@/types/form";
import { VisitCheckInType } from "@/types/Visitor";
import { Stack } from "@fluentui/react";
import { Avatar, Card, Spinner } from "@fluentui/react-components";
import { PersonFilled, TimerRegular } from "@fluentui/react-icons";
import React, { lazy, Suspense, useEffect, useState } from "react";
import LoadingPage from "./loading";

interface StatsCardProps<T> {
  title: string;
  callBackFn: (arg: any) => Promise<T[]>;
  options?: any;
}
const DataTable = lazy(() => import("@/components/table/DataTableFOUR"));

const StatsCard = <T extends Record<string, any>>(props: StatsCardProps<T>) => {
  const [data, setData] = useState<OperationStatus<T>>({
    status: "loading",
    data: null,
    message: "Loading data",
  });
  const { title, callBackFn, options } = props;

  const load = async () => {
    setData((p) => ({
      ...p,
      status: "loading",
      message: "Loading data",
    }));
    try {
      if (callBackFn) {
        const d = await callBackFn(options);
        setData({
          status: "success",
          data: d,
          message: "Data loaded successfully",
        });
      } else {
        setData({
          status: "error",
          data: null,
          message: "Missing CallbackFn",
        });
      }
    } catch (error: any) {
      setData({
        status: "error",
        data: null,
        message: error.message ?? "Error loading data",
      });
    }
  };

  useEffect(() => {
    load();
  }, []);
  return (
    <Card>
      <Stack horizontalAlign="center">
        <h3>{title}</h3>

        {data.status === "loading" ? (
          <Spinner size="extra-tiny" />
        ) : data.status === "error" ? (
          <p>{data.message}</p>
        ) : (
          <h1>{data.data?.length}</h1>
        )}
      </Stack>
    </Card>
  );
};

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
    onRender: (item: VisitCheckInType) => <CheckOutForm checkInData={item} />,
  },
];

const DashboardPage: React.FC = () => {
  const statsList: {
    title: string;
    callBackFn: () => Promise<any[]>;
    options?: any;
  }[] = [
    {
      title: "Today Visitors",
      callBackFn: getVisitors,
    },
    {
      title: "Total Check in",
      callBackFn: getCheckIn,
    },
    {
      title: "Currently Check in",
      callBackFn: getCheckIn,
      options: { isCheckedOut: true },
    },
  ];
  return (
    <Stack
      style={{ padding: "20px", flex: 1, width: "100%" }}
      tokens={{ childrenGap: 16 }}
      horizontalAlign="stretch"
    >
      {/* Check-In Stats Card */}
      <Stack.Item>
        <Stack
          horizontal
          tokens={{ childrenGap: 16 }}
          wrap
          horizontalAlign="stretch"
        >
          {statsList.map((props) => (
            <Stack.Item key={props.title} grow>
              <StatsCard {...props} key={props.title} />
            </Stack.Item>
          ))}
        </Stack>
      </Stack.Item>

      {/* Visitors Card */}
      <Stack.Item>
        <Suspense fallback={<LoadingPage />}>
          <DataTable
            fetchFn={getCheckIn}
            queries={{ isCheckedOut: false }}
            columns={columns}
            title="Currently Check-in "
            noDataRender={() => (
              <Result
                title="No checked in visitors currently"
                containerProps={{
                  style: { border: "none", boxShadow: "none" },
                }}
              />
            )}
          />
        </Suspense>
      </Stack.Item>
    </Stack>
  );
};

export default DashboardPage;
