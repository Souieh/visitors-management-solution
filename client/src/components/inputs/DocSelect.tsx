import { DocSelectProps } from "@/types/form";
import { Stack } from "@fluentui/react";
import {
  Button,
  Combobox,
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  Option,
  OptionOnSelectData,
  SelectionEvents,
  Spinner,
} from "@fluentui/react-components";
import { useEffect, useMemo, useState } from "react";

const DocSelect = <T extends Record<string, any>>({
  onOptionSelect,
  fetchCallBack,
  placeholder,
  render,
  whileSelectedRender,
  docMapper,
  value,
  selectedOptions,
  options,
  ...props
}: DocSelectProps<T>) => {
  const [documents, setDocuments] = useState<T[]>([]);
  const [loading, setLoading] = useState({
    status: "loading",
    message: "Loading data...",
  });

  const fetchDocuments = async () => {
    setLoading({
      status: "loading",
      message: "Loading data...",
    });
    try {
      let data: T[] = [];
      if (fetchCallBack) data = await fetchCallBack();
      setDocuments(data.map(docMapper ?? ((i) => i)) ?? []);

      setLoading({
        status: "ready",
        message: "Loading data...",
      });
    } catch (error: any) {
      setLoading({
        status: "error",
        message: error.message ?? "Failed fetching data",
      });
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const selectedOption = useMemo(() => value, [value]);

  const handleChange = (_e: SelectionEvents, data: OptionOnSelectData) => {
    onOptionSelect(data.optionValue);
  };

  return (
    <>
      <Combobox
        {...props}
        onOptionSelect={handleChange}
        placeholder={placeholder ?? "Select an Item"}
        selectedOptions={selectedOption ? [selectedOption] : []}
      >
        {loading.status === "loading" ? (
          <MessageBar intent="info" icon={<Spinner size="extra-tiny" />}>
            Loading documents...
          </MessageBar>
        ) : loading.status === "error" ? (
          <MessageBar intent="error">
            <MessageBarBody>{loading.message}</MessageBarBody>
            <MessageBarActions>
              <Button appearance="transparent" onClick={fetchDocuments}>
                Retry
              </Button>
            </MessageBarActions>
          </MessageBar>
        ) : (
          documents.map((doc) => (
            <Option key={doc._id} value={doc._id}>
              {render ? render(doc) : doc.name}
            </Option>
          ))
        )}
      </Combobox>
      {whileSelectedRender && value ? (
        <Stack style={{ paddingBlock: 8 }} horizontalAlign="center">
          {whileSelectedRender(documents.find((d) => d._id === value))}
        </Stack>
      ) : null}
    </>
  );
};

export default DocSelect;
