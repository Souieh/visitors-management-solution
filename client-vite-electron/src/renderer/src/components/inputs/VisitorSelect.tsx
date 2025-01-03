import { getVisitors } from "@/lib/visitor";
import { DocSelectProps } from "@/types/form";
import { VisitorType } from "@/types/Visitor";
import { Stack } from "@fluentui/react";
import DocSelect from "./DocSelect";

type VisitorSelectProps = Omit<
  DocSelectProps<VisitorType>,
  "render" | "fetchCallBack" | "whileSelectedRender"
>;

const VisitorSelect = (props: VisitorSelectProps) => (
  <DocSelect
    {...props}
    fetchCallBack={getVisitors}
    render={(doc: VisitorType) =>
      `${doc.identification?.idType ?? "N/A"} - ${
        doc.identification?.idNumber ?? "N/A"
      }| ${doc.name}`
    }
    whileSelectedRender={(doc?: VisitorType) => {
      if (!doc) return null;
      return (
        <Stack horizontal>
          Visitor Name : {doc?.name} , Id Number:{" "}
          {doc?.identification?.idNumber || "N/A"} , Id Type:{" "}
          {doc?.identification?.idType || "N/A"}{" "}
        </Stack>
      );
    }}
  />
);

export default VisitorSelect;
