import {
  Button,
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarIntent,
  MessageBarProps,
} from "@fluentui/react-components";
import { DismissCircleRegular } from "@fluentui/react-icons";
import { useState } from "react";

interface messageProps extends MessageBarProps {
  message?: string;
}
export const useMessage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messageProps, setMessageProps] = useState<messageProps>({
    message: "",
  });

  const showMessage = (intent: MessageBarIntent, message: string) => {
    setMessageProps({
      intent: intent,
      message: message, //@ts-ignore
    });
    setIsOpen(true);
  };

  const hideMessage = () => {
    setMessageProps({});
    setIsOpen(false);
  };

  const msgApi = {
    error: (message: string) => showMessage("error", message),
    success: (message: string) => showMessage("success", message),
    info: (message: string) => showMessage("info", message),
    clear: hideMessage,
  };
  return {
    msgApi,
    msgCtx: isOpen && (
      <MessageBar intent={messageProps.intent}>
        <MessageBarBody>{messageProps.message}</MessageBarBody>
        <MessageBarActions>
          <Button
            appearance="subtle"
            onClick={hideMessage}
            icon={<DismissCircleRegular />}
            content="Dismiss"
          />
        </MessageBarActions>
      </MessageBar>
    ),
  };
};
