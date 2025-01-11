import { useLayout } from "@/context/LayoutContext";
import { Separator, Stack } from "@fluentui/react";
import { Button, makeStyles } from "@fluentui/react-components";
import { DismissRegular, NavigationFilled } from "@fluentui/react-icons";
import AppBanner from "./AppBanner";
import AppNotification from "./AppNotification";
import AppSideBar from "./AppSideBar";
import AppUser from "./AppUser";

const useStyles = makeStyles({
  mobileMenu: {
    display: "none",
    "@media (max-width: 768px)": {
      display: "block", // Show mobile menu
      position: "fixed",
      top: "0",
      left: "0",
      right: 0,
      bottom: 0,
      width: "100vw",
      height: "100vh",

      backgroundColor: "#f3f3f3",
      zIndex: 9,
      overflowY: "auto",
      padding: "2rem",
    },
  },
  toggleButton: {
    display: "none",
    "@media (max-width: 768px)": {
      display: "flex",
      zIndex: 9,
      padding: 0,
    },
  },
});

const AppTopBar = ({ showBanner = false }) => {
  const { screenType, isSidebarVisible, toggleSidebar } = useLayout();
  const styles = useStyles();
  return (
    <>
      <Stack
        horizontal
        verticalAlign="center"
        tokens={{ childrenGap: 8 }}
        style={{
          padding: "1rem",
          backdropFilter: "blur(10px)",
          backgroundColor: "#fafafa",
          borderRadius: 16,
          zIndex: 9,
        }}
      >
        {/** {!isMenu && (
        <Stack.Item>
          <Stack horizontal verticalAlign="center">
            <Button
              icon={<ArrowLeftRegular />}
              onClick={() => navigate(-1)}
              appearance="subtle"
              shape="circular"
            />
            <AppBanner />
            <Button
              icon={<ArrowRightRegular />}
              onClick={() => navigate(1)}
              appearance="subtle"
              shape="circular"
            />
          </Stack>
        </Stack.Item>
      )} */}
        <Stack.Item style={{ flex: 1 }}>
          {(showBanner || screenType === "mobile") && <AppBanner />}
        </Stack.Item>
        <Separator vertical />
        <Stack.Item>
          <AppNotification />
        </Stack.Item>
        <Stack.Item>
          <AppUser />
        </Stack.Item>
        {screenType === "mobile" && (
          <Stack.Item>
            <Button
              size="large"
              appearance="subtle"
              onClick={toggleSidebar}
              icon={
                isSidebarVisible ? <DismissRegular /> : <NavigationFilled />
              }
            />
          </Stack.Item>
        )}
      </Stack>
      {isSidebarVisible && (
        <div className={styles.mobileMenu} onClick={toggleSidebar}>
          <AppSideBar />
        </div>
      )}
    </>
  );
};

export default AppTopBar;
