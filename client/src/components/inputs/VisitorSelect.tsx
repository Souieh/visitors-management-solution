import { getVisitors } from "@/lib/visitor";
import { DocSelectProps } from "@/types/form";
import { VisitorType } from "@/types/Visitor";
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
  />
);

export default VisitorSelect;
