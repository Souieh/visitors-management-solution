import VisitCheckInCard from "@/components/cards/VisitCheckInCard";
import { validateVisitCheckOutFormData } from "@/lib/validator";
import { checkOutVisitor } from "@/lib/visitor";
import LoadingPage from "@/pages/loading";
import { CustomFieldType, CustomFormProps } from "@/types/form";
import { VisitCheckInType, VisitCheckOutFormDataType } from "@/types/Visitor";
import {
  Button,
  Dialog,
  DialogSurface,
  DialogTrigger,
} from "@fluentui/react-components";
import { PenRegular } from "@fluentui/react-icons";
import React, { lazy, Suspense, useState } from "react";

const Form = lazy(() => import("@/components/form/UniversalForm"));

interface propType
  extends Omit<
    CustomFormProps<VisitCheckOutFormDataType>,
    | "validator"
    | "initialValues"
    | "fieldsConfig"
    | "callBack"
    | "containerStyle"
    | "onCancel"
    | "title"
  > {
  checkInData: VisitCheckInType;
}
const CheckOutForm: React.FC<propType> = ({
  checkInData,
  onSuccess,
  ...props
}) => {
  const [diagOpen, setDiagOpen] = useState<boolean>(false);
  // Initial values setup for the form
  const initialValues: VisitCheckOutFormDataType = {
    checkInId: "",
    checkOut: new Date().toLocaleTimeString(),
    checkOutComment: "",
  };

  const fieldsConfig: CustomFieldType<VisitCheckOutFormDataType>[] = [
    {
      name: "checkOut",
      label: "Check out hour",
      type: "time",
      placeholder: "Select The hour",
      style: { width: "100%" },
    },
    {
      name: "checkOutComment",
      label: "Comment",
      type: "input",
      placeholder: "...",
    },
  ];

  return (
    <Dialog open={diagOpen} onOpenChange={(_e, data) => setDiagOpen(data.open)}>
      <DialogTrigger>
        <Button icon={<PenRegular />} size="small" appearance="subtle">
          Check out
        </Button>
      </DialogTrigger>
      <DialogSurface title="Check out">
        <VisitCheckInCard data={checkInData} />
        <Suspense fallback={<LoadingPage />}>
          <Form
            {...props}
            callBack={checkOutVisitor}
            extraData={checkInData}
            validator={validateVisitCheckOutFormData}
            fieldsConfig={fieldsConfig}
            initialValues={initialValues}
            containerStyle={{
              backgroundColor: "none",
              border: "none",
              boxShadow: "none",
            }}
            title=" "
            onSuccess={(data) => {
              if (onSuccess) onSuccess(data);
              setDiagOpen(false);
            }}
            onCancel={() => setDiagOpen(false)}
          />
        </Suspense>
      </DialogSurface>
    </Dialog>
  );
};

export default CheckOutForm;
