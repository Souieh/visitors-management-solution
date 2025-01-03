import { getVisitors } from "@/lib/visitor";
import React from "react";
import DocView from "./DocView";

interface VisitorViewProps {
  docId?: string;
}

const VisitorView: React.FC<VisitorViewProps> = ({ docId }) => (
  <DocView docId={docId} fetchCallBack={getVisitors} />
);
export default VisitorView;
