import { locateRoute, mainRoutes } from "@/routes";
import { Stack } from "@fluentui/react";
import { makeStyles, Text } from "@fluentui/react-components";
import { PropsWithChildren, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AppFooter from "./AppFooter";
import AppSideBar from "./AppSideBar";
import AppTopBar from "./AppTopBar";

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
      zIndex: 1000,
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
      position: "absolute",
      top: "1rem",
      left: "1rem",
      zIndex: 999,
    },
  },
  mainContent: {
    flexGrow: 1,
    flex: 1,
    padding: "2px",
    overflow: "auto",
  },
});

const AppLayoutTwoMain = ({ children }: PropsWithChildren) => {
  const styles = useStyles();
  const { pathname } = useLocation();

  const isMenu = ["/", ""].includes(pathname.trim());
  const PageTitle = useMemo(
    () => locateRoute(pathname, mainRoutes)?.name,
    [pathname]
  );
  return (
    <div className={styles.appLayout}>
      {/* Sidebar */}
      {!isMenu && (
        <div className={styles.sidebar}>
          <AppSideBar />
        </div>
      )}
      <div className={styles.appSubLayout}>
        {!isMenu && (
          <div className={styles.topbar}>
            <AppTopBar />
          </div>
        )}

        {/* Main Content */}
        <main className={styles.mainContent}>
          <Stack
            styles={{
              root: {
                height: "100%",
                width: "100%",
                overflowY: "auto",
                border: "1px solid #e1e1e1",
                borderRadius: 8,
                paddingTop: 16,
                paddingBottom: 16,
                flex: 1,
                backgroundColor: "#e8e8e8",
              },
            }}
            tokens={{ childrenGap: 16 }}
          >
            {PageTitle && (
              <Stack.Item style={{ paddingTop: "1rem", paddingInline: "1rem" }}>
                <Text size={600}>{PageTitle}</Text>
              </Stack.Item>
            )}
            <Stack.Item style={{ flex: 1 }}>{children}</Stack.Item>
            <Stack.Item>
              <AppFooter />
            </Stack.Item>
          </Stack>
        </main>
      </div>
    </div>
  );
};
const AppLayoutTwoAuth = ({ children }: PropsWithChildren) => {
  const styles = useStyles();
  return (
    <div className={styles.appLayout + " fadeIn"}>
      {/* Main Content */}

      <main className={styles.mainContent}>
        <Stack
          styles={{
            root: {
              height: "100%",
              width: "100%",
              overflowY: "auto",
              border: "1px solid #e1e1e1",
              borderRadius: 8,
              padding: 16,
              backgroundColor: "#e8e8e8",
            },
          }}
          verticalAlign="center"
          tokens={{ childrenGap: 28 }}
        >
          <Stack.Item>{children}</Stack.Item>
          <Stack.Item>
            <AppFooter />
          </Stack.Item>
        </Stack>
      </main>
    </div>
  );
};

const AppLayoutTwo = ({ children }: PropsWithChildren) => {
  const { user } = useAuth();
  // If the user is not authenticated, redirect to login page
  const CurrentLayout = user ? AppLayoutTwoMain : AppLayoutTwoAuth;
  return <CurrentLayout>{children}</CurrentLayout>;
};
export default AppLayoutTwo;
