import CustomErrorBoundary from "@/components/miscs/CustomErrorBoundary";
import { VisitorsListPageLink } from "@/components/predefined/Links";
import { validateVisitor } from "@/lib/validator";
import { registerVisitor } from "@/lib/visitor";
import { CustomFieldType, CustomFormProps } from "@/types/form";
import { VisitorFormDataType } from "@/types/Visitor";
import { Stack } from "@fluentui/react";
import React, { lazy, Suspense } from "react";
import LoadingPage from "../loading";

const UniversalForm = lazy(() => import("@/components/form/UniversalForm")) as <
  T extends Record<string, any>
>(
  props: CustomFormProps<T>
) => React.ReactNode;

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

const NewVisitorPage: React.FC = () => {
  return (
    <Stack
      tokens={{ childrenGap: 16 }}
      style={{ height: "100%" }}
      verticalAlign="center"
      horizontalAlign="center"
    >
      <Stack.Item>
        <h2 style={{ textAlign: "center" }}>Add new visitor </h2>
      </Stack.Item>
      <Stack.Item>
        <CustomErrorBoundary>
          <Suspense fallback={<LoadingPage />}>
            <UniversalForm<VisitorFormDataType>
              callBack={registerVisitor}
              // onSuccess={() => navigate("/visitors")}
              resultPageProps={{
                title: "Success",
                message: "A new visitor was registred",
              }}
              extra={
                <Stack horizontal tokens={{ childrenGap: 8 }}>
                  <VisitorsListPageLink />
                </Stack>
              }
              validator={validateVisitor}
              initialValues={{
                name: "",
                identification: { idType: "", idNumber: "" },
                contact: { phone: "", email: "" },
                company: "",
              }}
              fieldsConfig={fieldsConfig}
            />
          </Suspense>
        </CustomErrorBoundary>
      </Stack.Item>
    </Stack>
  );
};
export default NewVisitorPage;
