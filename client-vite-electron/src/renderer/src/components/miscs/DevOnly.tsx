import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger,
} from "@fluentui/react-components";
import React, { PropsWithChildren } from "react";

const isDevMod = import.meta.env.MODE === "development";
// Component that only shows in development mode
const DevOnly: React.FC<PropsWithChildren> = ({ children }) => {
  // Check if the current environment is 'development'
  if (!isDevMod) {
    return null; // Don't render anything in production
  }
  if (!children) return null;
  return <div>{children}</div>;
};

interface DevOnlyDataViewProps extends PropsWithChildren {
  title?: string;
  data: any;
}
export const DevOnlyDataView: React.FC<DevOnlyDataViewProps> = ({
  title,
  data,
}) => {
  return (
    <DevOnly>
      <Dialog>
        <DialogTrigger>
          <Button>Show data</Button>
        </DialogTrigger>
        <DialogSurface
          style={{
            backgroundColor: "#f8d7da",
          }}
        >
          <DialogBody>
            <DialogTitle>
              {title}
              <p
                style={{
                  margin: 0,
                  padding: 0,
                  textAlign: "center",
                  flex: 1,
                  fontSize: 10,
                }}
              >
                This component is Dev only
              </p>
            </DialogTitle>
            <DialogContent>
              <pre
                style={{
                  backgroundColor: "#f1f1f1",
                  padding: "10px",
                  borderRadius: "5px",
                  fontSize: "14px",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {JSON.stringify(data, null, 2)}
              </pre>
            </DialogContent>
            <DialogActions>
              <DialogTrigger disableButtonEnhancement>
                <Button appearance="primary">Close</Button>
              </DialogTrigger>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>
    </DevOnly>
  );
};

export default DevOnly;
