import {
  Dialog,
  DialogFooter,
  DialogType,
  PrimaryButton,
  Stack,
} from "@fluentui/react";
import {
  Checkmark24Regular,
  ErrorCircle20Regular,
  Info24Regular,
} from "@fluentui/react-icons";
import { useState } from "react";

type level = "error" | "success" | "info";

export const useDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dialogProps, setDialogProps] = useState({
    title: "",
    level: "info",
    subText: "",
    type: DialogType.normal,
    icon: <Checkmark24Regular />,
  });

  const showDialog = (level: level, message: string) => {
    let title = "";
    let subText = "";
    let icon = null;
    switch (level) {
      case "error":
        title = "Error";
        subText = message;
        icon = <ErrorCircle20Regular />;
        break;
      case "success":
        title = "Success";
        subText = message;
        icon = <Checkmark24Regular />;
        break;
      case "info":
        title = "Information";
        subText = message;
        icon = <Info24Regular />;
        break;
    }

    setDialogProps({
      type: DialogType.normal,
      level: level,
      title,
      subText, //@ts-ignore
      icon,
    });
    setIsOpen(true);
  };

  const hideDialog = () => {
    setIsOpen(false);
  };

  const diagApi = {
    error: (message: string) => showDialog("error", message),
    success: (message: string) => showDialog("success", message),
    info: (message: string) => showDialog("info", message),
  };
  return {
    diagApi,
    diagCtx: (
      <Dialog
        hidden={!isOpen}
        onDismiss={hideDialog}
        dialogContentProps={{
          type: dialogProps.type,
          title: (
            <Stack
              horizontal
              tokens={{ childrenGap: 8 }}
              style={{
                color:
                  { error: "red", success: "green", info: "blue" }[
                    dialogProps.level
                  ] || "black",
              }}
            >
              <Stack.Item>{dialogProps.icon}</Stack.Item>
              <Stack.Item>{dialogProps.title}</Stack.Item>
            </Stack>
          ),
          subText: dialogProps.subText,
        }}
        modalProps={{
          isBlocking: false,
        }}
      >
        <DialogFooter>
          <PrimaryButton onClick={hideDialog} text="Ok" />
        </DialogFooter>
      </Dialog>
    ),
  };
};
