import {
  Button,
  makeStyles,
  Menu,
  MenuButton,
  MenuItemCheckbox,
  MenuList,
  MenuPopover,
  MenuTrigger,
  Text,
} from "@fluentui/react-components";
import React, { createContext, useContext, useEffect, useState } from "react";
//@ts-ignore
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
//@ts-ignore
import { oneDark as dracula } from "react-syntax-highlighter/dist/esm/styles/prism"; // You can choose different styles

const useStyles = makeStyles({
  floatingButton: {
    position: "fixed",
    bottom: "16px",
    right: "16px",
    zIndex: 1000,
  },
  debugPanel: {
    position: "fixed",
    top: "70px",
    bottom: "70px",
    right: "16px",
    width: "300px",
    overflowY: "auto",
    backgroundColor: "#1b1b1b",
    color: "#f0f0f0",
    padding: "10px",
    borderRadius: "8px",
    zIndex: 1000,
    fontSize: "12px",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
  },
  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "10px",
  },
  logContainer: {
    overflowY: "auto",
    flex: 1,
    padding: "10px",
    backgroundColor: "#282828",
    borderRadius: "8px",
    color: "#f0f0f0",
    fontSize: "12px",
  },
});

// Context
const DevModeContext = createContext<{
  isGridVisible: boolean;
  isLogPanelVisible: boolean;
  toggleGrid: () => void;
  toggleLogPanel: () => void;
  logs: string[];
  clearLogs: () => void;
}>({
  isGridVisible: false,
  isLogPanelVisible: false,
  toggleGrid: () => {},
  toggleLogPanel: () => {},
  logs: [],
  clearLogs: () => {},
});

// Hook
export const useDevMode = () => useContext(DevModeContext);

// Main Component
const DevMode: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isGridVisible, setGridVisible] = useState(false);
  const [isLogPanelVisible, setLogPanelVisible] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const toggleGrid = () => setGridVisible((prev) => !prev);
  const toggleLogPanel = () => setLogPanelVisible((prev) => !prev);
  const clearLogs = () => setLogs([]);

  // Capture console logs
  useEffect(() => {
    const originalLog = console.log;
    console.log = (...args: unknown[]) => {
      setLogs((prev) => [...prev, args.map(String).join(" ")]);
      originalLog(...args);
    };
    return () => {
      console.log = originalLog;
    };
  }, []);

  return (
    <DevModeContext.Provider
      value={{
        isGridVisible,
        isLogPanelVisible,
        toggleGrid,
        toggleLogPanel,
        logs,
        clearLogs,
      }}
    >
      <div className="app-container">{children}</div>
      <DevModeFloatingButton />
      {isGridVisible && <DebugGridStyles />}
      {isLogPanelVisible && <DebugPanel logs={logs} clearLogs={clearLogs} />}
    </DevModeContext.Provider>
  );
};

// Floating Button
const DevModeFloatingButton: React.FC = () => {
  const { toggleGrid, toggleLogPanel } = useDevMode();
  const styles = useStyles();
  return (
    <Menu>
      <MenuTrigger disableButtonEnhancement>
        <MenuButton className={styles.floatingButton}>Dev options</MenuButton>
      </MenuTrigger>

      <MenuPopover>
        <MenuList>
          <MenuItemCheckbox onClick={toggleGrid} value="grid" name="grid">
            Toggle Grid Layout
          </MenuItemCheckbox>
          <MenuItemCheckbox onClick={toggleLogPanel} value="log" name="log">
            Toggle Log Panel
          </MenuItemCheckbox>
        </MenuList>
      </MenuPopover>
    </Menu>
  );
};

// Debug Panel
const DebugPanel: React.FC<{ logs: string[]; clearLogs: () => void }> = ({
  logs,
  clearLogs,
}) => {
  const styles = useStyles();
  return (
    <div className={styles.debugPanel}>
      <Text weight="bold" size={300}>
        Console Logs
      </Text>
      <SyntaxHighlighter
        className={styles.logContainer}
        language="javascript"
        style={dracula} // Apply Dracula theme
        wrapLines={true} // Enable line wrapping
      >
        {logs.map((log, _index) => log)}
      </SyntaxHighlighter>
      <Button appearance="primary" onClick={clearLogs}>
        Clear Logs
      </Button>
    </div>
  );
};

// Debug Styles
const DebugGridStyles: React.FC = () => {
  return (
    <style>
      {`
       .app-container  * {
          outline: 1px solid red;
        }
      `}
    </style>
  );
};

export default DevMode;
