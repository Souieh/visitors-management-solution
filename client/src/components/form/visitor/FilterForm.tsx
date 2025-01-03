import { validateVisitCheckOutFormData } from "@/lib/validator";
import { checkOutVisitor } from "@/lib/visitor";
import { CustomFieldType, CustomFormProps } from "@/types/form";
import { VisitCheckOutFormDataType } from "@/types/Visitor";
import React from "react";
import Form from "../UniversalForm";

const fieldsConfig: CustomFieldType<any>[] = [
  {
    name: "visitorId",
    label: "Visitor",
    type: "visitor",
    placeholder: "type to search",
  },
  {
    name: "checkOut",
    label: "Check out hour",
    type: "host",
    placeholder: "Select The hour",
  },
  {
    name: "checkOutComment",
    label: "Comment",
    type: "input",
    placeholder: "...",
  },
];

type propType = Omit<
  CustomFormProps<VisitCheckOutFormDataType>,
  "validator" | "initialValues" | "fieldsConfig" | "callBack"
>;
const FilterForm: React.FC<propType> = (props) => {
  // Initial values setup for the form
  const initialValues: VisitCheckOutFormDataType = {
    checkInId: "",
    checkOut: new Date().toTimeString(),
    checkOutComment: "",
  };
  return (
    <Form<VisitCheckOutFormDataType>
      {...props}
      containerStyle={{
        maxWidth: "100%",
      }}
      size="small"
      title="Filter"
      callBack={checkOutVisitor}
      validator={validateVisitCheckOutFormData}
      initialValues={initialValues}
      fieldsConfig={fieldsConfig}
      hiddenButtons={["cancel", "refresh", "reset"]}
    />
  );
};

export default FilterForm;
