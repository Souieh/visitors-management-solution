import CustomErrorBoundary from "@/components/miscs/CustomErrorBoundary";
import { Stack } from "@fluentui/react";
import React, { lazy, Suspense } from "react";
import LoadingPage from "../loading";

const CheckInVisitorForm = lazy(
  () => import("@/components/form/visitor/CheckInVisitorForm")
);

const CheckInPage: React.FC = () => {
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
            <CheckInVisitorForm callBack={(d) => Promise.resolve(d)} />
          </Suspense>
        </CustomErrorBoundary>
      </Stack.Item>
    </Stack>
  );
};
export default CheckInPage;
