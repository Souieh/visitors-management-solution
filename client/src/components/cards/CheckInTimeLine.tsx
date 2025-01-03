import { getCheckIn } from "@/lib/visitor";
import { VisitorType } from "@/types/Visitor";
import React from "react";
import DocView from "../display/DocView";
import DataTableFOUR from "../table/DataTableFOUR";

interface CheckInTimeLineProps {
  visitorId: VisitorType["_id"];
}

const CheckInTimeLine: React.FC<CheckInTimeLineProps> = ({ visitorId }) => {
  const Load = () => getCheckIn({ visitorId });

  return (
    <DataTableFOUR
      columns={[
        {
          key: "host",
          fieldName: "hostId",
          name: "Host",
          onRender: (item) => <DocView docId={item.hostId} />,
        },
        {
          key: "checkIn",
          fieldName: "checkIn",
          name: "Check in",
          onRender: (item) => <DocView docId={item.checkIn} />,
        },
        {
          key: "checkOut",
          fieldName: "checkOut",
          name: "Check out",
          onRender: (item) => <DocView docId={item.checkOut} />,
        },
        {
          key: "data",
          fieldName: "date",
          name: "Date",
          onRender: (item) => item.date,
        },
      ]}
      fetchFn={Load}
    />
  );
};

export default CheckInTimeLine;
