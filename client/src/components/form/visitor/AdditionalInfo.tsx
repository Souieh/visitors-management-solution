import { setNestedValue } from "@/lib/other";
import { additionalInfo } from "@/types/Visitor"; // Assuming you have the interface in this file
import { Stack } from "@fluentui/react";
import {
  Button,
  Card,
  CardHeader,
  Checkbox,
  Field,
  Input,
  Popover,
  PopoverSurface,
  PopoverTrigger,
} from "@fluentui/react-components";
import React, { useEffect, useState } from "react";

interface AdditionalInfoProps {
  onSubmit?: (data: additionalInfo) => void;
  onValidate?: (isValid: boolean) => void;
  extra?: React.ReactNode;
}

const AdditionalInfo: React.FC<AdditionalInfoProps> = ({
  onSubmit,
  onValidate,
  extra,
}) => {
  const [data, setData] = useState<additionalInfo>({
    vehicleInfo: {
      isVehicleCarried: false,
      licensePlate: "",
      type: "",
    },
    comments: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [touched, setTouched] = useState<any>({});

  // Validate form data
  const validateForm = () => {
    const errors: any = {};
    if (data.vehicleInfo.isVehicleCarried && !data.vehicleInfo.licensePlate)
      errors.licensePlate =
        "License plate is required when vehicle is carried.";
    if (data.vehicleInfo.isVehicleCarried && !data.vehicleInfo.type)
      errors.vehicleType = "Vehicle type is required.";

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const newData = setNestedValue({ ...data }, name, value);
    setData(newData);
  };

  const handleBlur = (name: string) => {
    setTouched((prev: any) => ({
      ...prev,
      [name]: true,
    }));
  };

  useEffect(() => {
    if (onValidate) onValidate(validateForm());
    if (onSubmit) onSubmit(data);
  }, [data]);

  return (
    <Card>
      <CardHeader header={"Additional Information"} />

      <Stack horizontal tokens={{ childrenGap: 16 }}>
        <Stack.Item grow>
          <Field label="Comments">
            <Input
              name="comments"
              value={data.comments || ""}
              onChange={handleChange}
              onBlur={() => handleBlur("comments")}
              placeholder="Enter any additional comments"
            />
          </Field>
        </Stack.Item>
      </Stack>
      <Stack horizontal tokens={{ childrenGap: 16 }}>
        <Stack.Item grow>
          <Checkbox
            name="vehicleInfo.isVehicleCarried"
            checked={data.vehicleInfo.isVehicleCarried}
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                vehicleInfo: {
                  ...prev.vehicleInfo,
                  isVehicleCarried: e.target.checked,
                },
              }))
            }
          />
          Is Vehicle Carried?
        </Stack.Item>
      </Stack>

      {data.vehicleInfo.isVehicleCarried && (
        <Stack horizontal tokens={{ childrenGap: 16 }}>
          <Stack.Item grow>
            <Field label="License Plate" required>
              <Input
                name="vehicleInfo.licensePlate"
                value={data.vehicleInfo.licensePlate}
                onChange={handleChange}
                onBlur={() => handleBlur("vehicleInfo.licensePlate")}
                placeholder="Enter vehicle license plate"
              />
              {touched.vehicleInfo?.licensePlate && errors.licensePlate && (
                <div style={{ color: "red" }}>{errors.licensePlate}</div>
              )}
            </Field>
          </Stack.Item>

          <Stack.Item grow>
            <Field label="Vehicle Type" required>
              <Input
                name="vehicleInfo.type"
                value={data.vehicleInfo.type || ""}
                onChange={handleChange}
                onBlur={() => handleBlur("vehicleInfo.type")}
                placeholder="Enter vehicle type"
              />
              {touched.vehicleInfo?.type && errors.vehicleType && (
                <div style={{ color: "red" }}>{errors.vehicleType}</div>
              )}
            </Field>
          </Stack.Item>
        </Stack>
      )}
      {extra}
      {import.meta.env.NODE_ENV === "development" && (
        <Popover>
          <PopoverTrigger disableButtonEnhancement>
            <Button>Show data</Button>
          </PopoverTrigger>

          <PopoverSurface tabIndex={-1}>
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </PopoverSurface>
        </Popover>
      )}
    </Card>
  );
};

export default AdditionalInfo;
