import { useMessage } from "@/components/feedback/useMessage";
import HostSelect from "@/components/inputs/HostSelect";
import VisitorSelect from "@/components/inputs/VisitorSelect";
import { DevOnlyDataView } from "@/components/miscs/DevOnly";
import { CloseButton } from "@/components/predefined/Buttons";
import Result from "@/components/usable/Result";
import Submitter from "@/components/usable/Submitter";
import { getNestedValue, setNestedValue } from "@/lib/other";
import { CustomFormProps, OperationStatus, optionType } from "@/types/form";
import { Stack } from "@fluentui/react";
import {
  Card,
  CardHeader,
  Combobox,
  Field,
  Input,
  MessageBar,
  Option,
  Spinner,
} from "@fluentui/react-components";
import React, { useEffect, useState } from "react";

const UniversalForm = <T extends Record<string, any>>({
  onSuccess,
  onCancel,
  validator,
  extra,
  fieldsConfig,
  initialValues,
  title,
  callBack,
  resultPageProps,
}: CustomFormProps<T>) => {
  const [data, setData] = useState<T>(initialValues);
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState<OperationStatus<T>>({
    status: "ready",
    message: "",
  });
  const [touched, setTouched] = useState<any>({});
  const { msgApi } = useMessage();
  // Validate form data using Validator class
  const validateForm = () => {
    const errors = validator(data);
    setErrors(errors);

    return { isValid: !Object.values(errors).some((error) => !!error), errors }; // Returns true if no errors
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setData(setNestedValue({ ...data }, name, value));
    const isTouched = getNestedValue(touched, name);
    if (!isTouched) {
      setTouched(setNestedValue({ ...touched }, name, true));
    }
  };

  const handleComboboxChange = (name: string, value?: string) => {
    setData(setNestedValue({ ...data }, name, value));
    const isTouched = getNestedValue(touched, name);
    if (!isTouched) {
      setTouched(setNestedValue({ ...touched }, name, true));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    const isTouched = getNestedValue(touched, name);
    if (!isTouched) {
      setTouched(setNestedValue({ ...touched }, name, true));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm().isValid) {
      setLoading({ status: "loading", message: "Saving data in progress ..." });
      if (onSuccess) onSuccess(data); // Optionally, call onSubmit if passed

      try {
        // Submit the form data
        let res;
        alert(JSON.stringify(data, null, 2));
        if (callBack) res = await callBack(data);

        msgApi.success("The data saved.");

        setLoading({
          status: "success",
          message: "The data have been registred",
        });
        resetFields();
        if (onSuccess) onSuccess(res?.data); // Optionally, call onSubmit if passed
      } catch (error: any) {
        setLoading({
          status: "error",
          message: error.message ?? "Uknown error",
        });
      }
    } else {
      setLoading({
        status: "error",
        message: "Please fill in all required fields correctly.",
      });
    }
  };

  const resetFields = () => {
    setData(initialValues);
    setErrors({});
    setTouched({});
  };
  useEffect(() => {
    setLoading({
      status: "ready",
      message: "",
    });
    validateForm();
  }, [data]);
  const renderField = (field: any, parent?: string) => {
    const path = parent ? `${parent}.${field.name}` : field.name;
    const value = getNestedValue(data, path);
    const isTouched = getNestedValue(touched, path);
    const errorMessage = isTouched ? getNestedValue(errors, path) : " ";

    const validationState = isTouched
      ? errorMessage
        ? "error"
        : "success"
      : "none";

    return (
      <Stack.Item key={path} grow={1} style={field.style}>
        <Field
          label={field.label}
          validationMessage={errorMessage ?? ""}
          validationState={validationState}
        >
          {field.type === "visitor" ? (
            <VisitorSelect
              id={path}
              name={path}
              onOptionSelect={(value) => handleComboboxChange(path, value)}
              placeholder="Please select visitor"
              value={value}
              onBlur={handleBlur}
              key={path}
            />
          ) : field.type === "host" ? (
            <HostSelect
              id={path}
              name={path}
              onOptionSelect={(value) => handleComboboxChange(path, value)}
              placeholder="Please select a host"
              value={value}
              onBlur={handleBlur}
              key={path}
            />
          ) : field.type === "combobox" ? (
            <Combobox
              id={path}
              name={path}
              placeholder={field.placeholder}
              value={value}
              onOptionSelect={(__, data) =>
                handleComboboxChange(path, data.optionValue)
              }
              onBlur={handleBlur}
              clearable
            >
              {field.options?.map((option: optionType) => (
                <Option
                  key={typeof option == "string" ? option : option.value}
                  value={typeof option == "string" ? option : option.value}
                >
                  {typeof option == "string" ? option : option.text}
                </Option>
              ))}
            </Combobox>
          ) : field.type === "time" ? (
            <Input
              type="time"
              name={path}
              value={value ?? null}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          ) : field.type === "date" ? (
            <Input
              type="date"
              name={path}
              value={value ?? null}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={field.placeholder}
            />
          ) : field.type === "number" ? (
            <Input
              type="number"
              name={path}
              value={value}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={field.placeholder}
            />
          ) : (
            <Input
              type="text"
              name={path}
              value={value}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={field.placeholder}
            />
          )}
        </Field>
      </Stack.Item>
    );
  };

  return (
    <Card
      style={{
        position: "relative",
        overflow: "hidden",
        maxWidth: 600,
        margin: "auto",
      }}
    >
      <CardHeader header={title} />
      <form onSubmit={handleSubmit}>
        <Stack tokens={{ childrenGap: 16 }} wrap>
          {loading.status === "error" && (
            <Stack.Item grow>
              <MessageBar intent="error">{loading.message}</MessageBar>
            </Stack.Item>
          )}
          <Stack.Item grow>
            <Stack horizontal tokens={{ childrenGap: 16 }} wrap>
              {fieldsConfig.map((field) => {
                if (field.type === "group") {
                  // Render nested fields inside a group
                  return (
                    <Stack.Item key={field.name.toString()} grow>
                      <Field label={field.label}>
                        {field?.fields && (
                          <Stack horizontal tokens={{ childrenGap: 16 }} wrap>
                            {field?.fields?.map((nestedField) =>
                              renderField(nestedField, field.name.toString())
                            )}
                          </Stack>
                        )}
                      </Field>
                    </Stack.Item>
                  );
                }
                return renderField(field);
              })}
            </Stack>
          </Stack.Item>
          <Stack.Item grow>
            <Submitter
              onCancel={onCancel}
              onSubmit={handleSubmit}
              onReset={resetFields}
              hiddenButtons={["refresh"]}
              loading={loading}
            />
          </Stack.Item>
        </Stack>
      </form>

      {loading.status === "loading" ? (
        <div className="overlay">
          <Spinner size="medium" />
        </div>
      ) : loading.status === "success" ? (
        <div className="overlay">
          <Result
            status="success"
            message={loading.message}
            {...(resultPageProps ?? {})}
            extra={
              <Stack
                tokens={{ childrenGap: 8 }}
                verticalAlign="center"
                horizontalAlign="center"
              >
                {extra}
                <CloseButton
                  onClick={() => setLoading({ status: "ready", message: "" })}
                />
              </Stack>
            }
          />
        </div>
      ) : null}
      <DevOnlyDataView data={{ data, touched, errors }} title={title} />
    </Card>
  );
};

export default UniversalForm;
