import LoadingPage from "@/pages/loading";
import { locateRoute, mainRoutes } from "@/routes";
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
    width: "100%", // Fix overflow caused by 100vw
  },
  appSidebar: {
    display: "flex",
    height: "100vh",
    width: "200px",
    flexDirection: "column",
    borderRight: "1px solid lightgray",
    backgroundColor: "#fafafa",
    paddingBlock: "2rem",
    paddingInline: "1rem",
    overflowY: "auto",
    "@media (max-width: 768px)": {
      display: "none",
    },
  },
  appSubLayout: {
    display: "flex",
    height: "100vh",
    width: "100%", // Take full width when sidebar is hidden
    flexDirection: "column",
    flex: 1,
    alignItems: "stretch",
  },
  appTopbar: {
    borderBottom: "1px solid lightgray",
    backgroundColor: "#fafafa",
    width: "100%",
    overflowX: "auto",
  },
  mainContent: {
    margin: "4px",
    width: "calc(100% - 8px)",
    flex: 1,
    height: "cac(100vh - 60px)",
    overflowY: "auto", // Make only mainContent scrollable
    border: "1px solid #e1e1e1",
    borderRadius: "8px",
    backgroundColor: "#e8e8e8",
    // padding: "1rem", // Ensure padding is consistent
    padding: "2px",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
  },
});

const AppMainLayout = ({ children }: PropsWithChildren) => {
  const styles = useStyles();
  const { pathname } = useLocation();

  const isMainPage = useMemo(() => ["/", ""].includes(pathname), [pathname]);
  const PageTitle = useMemo(
    () => locateRoute(pathname, mainRoutes)?.name,
    [pathname, mainRoutes]
  );
  return (
    <div className={`${styles.appLayout} fadeIn`}>
      {!isMainPage && (
        <nav className={styles.appSidebar}>
          <AppSideBar />
        </nav>
      )}
      <div className={styles.appSubLayout}>
        {!isMainPage && (
          <nav className={styles.appTopbar}>
            <AppTopBar />
          </nav>
        )}
        <main className={styles.mainContent}>
          {PageTitle && (
            <div style={{ paddingTop: "1rem", paddingInline: "1rem" }}>
              <Text size={600}>{PageTitle}</Text>
            </div>
          )}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {children}
          </div>
          <div>
            <AppFooter />
          </div>
        </main>
      </div>
    </div>
  );
};
const AppAuthLayout = ({ children }: PropsWithChildren) => {
  const styles = useStyles();
  return (
    <div className={styles.appLayout + " fadeIn"}>
      {/* Main Content */}

      <main className={styles.mainContent}>
        <div style={{ flex: 1 }}>{children}</div>
        <div>
          <AppFooter />
        </div>
      </main>
    </div>
  );
};

const AppLayout = ({ children }: PropsWithChildren) => {
  const { user, loading } = useAuth();
  // If the user is not authenticated, redirect to login page
  const CurrentLayout = user ? AppMainLayout : AppAuthLayout;
  if (loading) {
    return (
      <AppAuthLayout>
        <LoadingPage />
      </AppAuthLayout>
    );
  }
  return <CurrentLayout>{children}</CurrentLayout>;
};
export default AppLayout;
