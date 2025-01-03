import CheckInTimeLine from "@/components/cards/CheckInTimeLine";
import VisitorDetails from "@/components/cards/VisitorDetails";
import { DevOnlyDataView } from "@/components/miscs/DevOnly";
import { RefreshButton } from "@/components/predefined/Buttons";
import Result from "@/components/usable/Result";
import { getVisitorById } from "@/lib/visitor";
import { OperationStatus } from "@/types/form";
import { VisitorType } from "@/types/Visitor";
import { Stack } from "@fluentui/react";
import {
  Avatar,
  Card,
  CardHeader,
  SelectTabData,
  SelectTabEvent,
  Tab,
  TabList,
  Text,
  tokens,
} from "@fluentui/react-components";
import {
  CalendarRegular,
  PersonCircle24Regular,
  PersonInfoRegular,
  PersonLockRegular,
} from "@fluentui/react-icons";
import React, { CSSProperties, FC, useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

type TabType = {
  key: string | number;
  Title: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
};

export interface VisitorPageHeaderPropType {
  data?: VisitorType;
  containerStyle?: CSSProperties;
}
export const VisitorPageHeader: FC<VisitorPageHeaderPropType> = ({
  data,
  containerStyle,
}) => {
  const { name, identification } = data ?? {};
  return (
    <Card
      style={{
        marginBottom: "20px",
        border: `1px solid ${tokens.colorNeutralStroke1}`,
        padding: "16px",
        ...(containerStyle ?? {}),
      }}
    >
      <CardHeader
        image={<Avatar icon={<PersonCircle24Regular />} size={72} />}
        header={
          <Text size={600} weight="bold">
            {name ?? "Visitor's name not set"}
          </Text>
        }
        description={
          <Text size={300} weight="regular">
            {identification?.idType ?? "N / A"} -
            {identification?.idNumber ?? "N / A"} -
          </Text>
        }
      />
    </Card>
  );
};

const getTabsList: (visitorId: string) => TabType[] = (visitorId) => [
  {
    key: "info",
    Title: "Visitor Information",
    icon: <PersonInfoRegular />,
    children: <VisitorDetails visitorId={visitorId} />,
  },
  {
    key: "checkin",
    Title: "Check-In List",
    icon: <CalendarRegular />,
    children: <CheckInTimeLine visitorId={visitorId} />,
  },
  {
    key: "admin",
    Title: "Administration",
    icon: <PersonLockRegular />,
    children: visitorId,
  },
];

const VisitorPage = ({
  visitorId: visitorIdFromProps,
}: {
  visitorId: string;
}) => {
  const [operation, setOperation] = useState<OperationStatus<VisitorType>>({
    status: "loading",
    message: "Loading...",
  });
  const { visitorId: visitorIdFromParams } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const visitorId = visitorIdFromProps ?? visitorIdFromParams;
  const TabsList = useMemo(() => getTabsList(visitorId), []);

  const currentTab = searchParams.get("tab") || TabsList[0].key;

  const handleTabChange = (_e: SelectTabEvent, data: SelectTabData) => {
    setSearchParams({ tab: data.value as string });
  };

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
    <Stack
      style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}
      tokens={{ childrenGap: 16 }}
    >
      {/* Header Section */}
      <Stack.Item>
        <DevOnlyDataView data={operation.data} title={"Visitor data"} />
      </Stack.Item>
      <Stack.Item>
        <VisitorPageHeader data={operation.data} />
      </Stack.Item>
      <Stack.Item>
        <TabList selectedValue={currentTab} onTabSelect={handleTabChange}>
          {TabsList.map((t) => (
            <Tab value={t.key} key={t.key}>
              {t.Title}
            </Tab>
          ))}
        </TabList>
      </Stack.Item>

      <Stack.Item>
        {TabsList.find((t) => t.key === currentTab)?.children ?? (
          <Result title="Select a tab" />
        )}
      </Stack.Item>
    </Stack>
  );
};

export default VisitorPage;
