import { Separator, Stack } from "@fluentui/react";
import { Button, makeStyles } from "@fluentui/react-components";
import { DismissRegular, NavigationFilled } from "@fluentui/react-icons";
import { useState } from "react";
import AppBanner from "./AppBanner";
import AppNotification from "./AppNotification";
import AppSideBar from "./AppSideBar";
import AppUser from "./AppUser";

const useStyles = makeStyles({
  appLayout: {
    display: "flex",
    height: "100vh",
  },
  appSubLayout: {
    display: "flex",
    height: "100vh",
    flexDirection: "column",
    flex: 1,
  },
  topbar: {
    padding: "1rem",
    borderBottom: "1px solid lightgray",
    backgroundColor: "#fafafa",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  sidebar: {
    padding: "1rem",
    paddingTop: "3rem",
    borderRight: "1px solid lightgray",
    backgroundColor: "#fafafa",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    "@media (max-width: 768px)": {
      display: "none", // Hide sidebar on small screens
    },
  },
  mobileMenu: {
    display: "none",
    "@media (max-width: 768px)": {
      display: "block", // Show mobile menu
      position: "fixed",
      top: "0",
      left: "0",
      backgroundColor: "#f3f3f3",
      zIndex: 1009,
      width: "100vw",
      height: "100vh",
      overflowY: "auto",
      padding: "1rem",
    },
  },
  toggleButton: {
    display: "none",
    "@media (max-width: 768px)": {
      display: "block",
    },
  },
  mainContent: {
    flexGrow: 1,
    padding: "2px",
    overflow: "auto",
  },
});
const AppTopBar = ({ showBanner = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const styles = useStyles();
  return (
    <Stack
      horizontal
      horizontalAlign="stretch"
      verticalAlign="center"
      styles={{
        root: {
          padding: "1rem",
          height: "60",
          width: "100%",
          backdropFilter: "blur(10px)",
          backgroundColor: "#fafafa",
          borderRadius: 16,
        },
      }}
    >
      <Stack.Item>
        {/* Mobile Menu */}
        <Button
          size="large"
          className={styles.toggleButton}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          icon={isMobileMenuOpen ? <DismissRegular /> : <NavigationFilled />}
        />
        {isMobileMenuOpen && (
          <div
            className={styles.mobileMenu}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ padding: 48 }}
          >
            <AppSideBar />
          </div>
        )}
      </Stack.Item>
      <Stack.Item grow>{showBanner && <AppBanner />} </Stack.Item>
      <Separator vertical />
      <Stack.Item>
        <AppNotification />
      </Stack.Item>
      <Stack.Item>
        <AppUser />
      </Stack.Item>
    </Stack>
  );
};

export default AppTopBar;
