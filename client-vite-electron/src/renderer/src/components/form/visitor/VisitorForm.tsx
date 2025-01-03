import { validateVisitor } from "@/lib/validator";
import { CustomFieldType, CustomFormProps } from "@/types/form";
import { VisitorFormDataType } from "@/types/Visitor";
import React from "react";
import UniversalForm from "../UniversalForm";

const idTypeOptions = ["Passport", "ID Card", "Driver Licence"];

const fieldsConfig: CustomFieldType<VisitorFormDataType>[] = [
  {
    name: "name",
    label: "Full Name",
    type: "input",
    placeholder: "Enter full name",
    required: true,
  },
  {
    name: "identification",
    label: "Identification",
    type: "group", // Nested field group
    fields: [
      {
        name: "idType",
        label: "ID Type",
        type: "combobox",
        options: idTypeOptions,
        placeholder: "Select ID Type",
        required: true,
      },
      {
        name: "idNumber",
        label: "ID Number",
        type: "input",
        placeholder: "Enter ID number",
        required: true,
      },
    ],
  },
  {
    name: "contact",
    label: "Contact Info",
    type: "group", // Nested field group
    fields: [
      {
        name: "phone",
        label: "Phone",
        type: "input",
        placeholder: "Enter phone number",
      },
      {
        name: "email",
        label: "Email",
        type: "input",
        placeholder: "Enter email",
      },
    ],
  },
  {
    name: "company",
    label: "Company/Organization",
    type: "input",
    placeholder: "Enter company or organization",
  },
];

type propType = Omit<
  CustomFormProps<VisitorFormDataType>,
  "validator" | "initialValues" | "fieldsConfig"
>;

const VisitorForm: React.FC<propType> = (props) => {
  // Validate form data using Validator class

  return (
    <UniversalForm
      {...props}
      validator={validateVisitor}
      initialValues={{
        name: "",
        identification: { idType: "", idNumber: "" },
        contact: { phone: "", email: "" },
        company: "",
      }}
      fieldsConfig={fieldsConfig}
    />
  );
};

export default VisitorForm;
