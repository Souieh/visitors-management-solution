import { validateVisitDetails } from "@/lib/validator";
import { checkInVisitor } from "@/lib/visitor";
import { CustomFieldType, CustomFormProps } from "@/types/form";
import { VisitCheckInFormDataType } from "@/types/Visitor";
import React from "react";
import Form from "../UniversalForm";

const fieldsConfig: CustomFieldType<VisitCheckInFormDataType>[] = [
  {
    name: "visitorId",
    label: "Visitor",
    type: "visitor",
    placeholder: "Select The visitor",
    style: { width: "100%" },
  },
  {
    name: "hostId",
    label: "Host",
    type: "host",
    placeholder: "Select The host",
    style: { width: "100%" },
  },
  {
    name: "date",
    label: "Check In Date",
    type: "date", // Date input
    placeholder: "Enter check in date",
  },
  {
    name: "checkIn",
    label: "Check In hour",
    type: "time", // Time input
    placeholder: "Enter check in hour",
  },
  {
    name: "purpose",
    label: "Purpose",
    type: "input",
    placeholder: "Enter purpose",
  },
];

type propType = Omit<
  CustomFormProps<VisitCheckInFormDataType>,
  "validator" | "initialValues" | "fieldsConfig"
>;
const CheckInVisitorForm: React.FC<propType> = (props) => {
  // Initial values setup for the form
  const initialValues: VisitCheckInFormDataType = {
    checkIn: new Date().toTimeString(),
    date: new Date().toDateString(),
    visitorId: "",
    hostId: "",
  };

  return (
    <Form
      {...props}
      callBack={checkInVisitor}
      validator={validateVisitDetails}
      initialValues={initialValues}
      fieldsConfig={fieldsConfig} // No @ts-ignore needed
    />
  );
};

export default CheckInVisitorForm;
