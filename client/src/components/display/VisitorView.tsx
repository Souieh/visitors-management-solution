import { getVisitors } from "@/lib/visitor";
import { VisitorType } from "@/types/Visitor";
import React from "react";
import DocView, { DocViewProps } from "./DocView";

interface VisitorViewProps
  extends Omit<DocViewProps<VisitorType>, "fetchCallBack"> {}

const VisitorView: React.FC<VisitorViewProps> = (props) => (
  <DocView {...props} fetchCallBack={getVisitors} />
);
export default VisitorView;
