import { Spinner } from "@fluentui/react-components";
import React, { lazy, Suspense } from "react";
import { Outlet, Route, Routes } from "react-router-dom";
import AppLayoutTwo from "./components/layout/AppLayoutTwo";
import PrivateRoute from "./components/PrivateRoute";
import { useAuth } from "./context/AuthContext";
import LoadingPage from "./pages/loading";
import { AppRoute, authRoutes, mainRoutes } from "./routes";

const NotFound = lazy(() => import("./pages/notfound"));

const renderRoutes = (routes: AppRoute[]) => {
  return routes.map((route: AppRoute) => (
    <Route
      key={route.path}
      path={route.path}
      element={
        !!route.children || !route.element ? (
          <Outlet />
        ) : (
          <Suspense fallback={<LoadingPage />}>
            <route.element {...(route.elementProps ?? {})} />
          </Suspense>
        )
      }
    >
      {!!route.children ? renderRoutes(route.children) : null}
    </Route>
  ));
};

const AppRouter: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <AppLayoutTwo>
        <Spinner size="extra-large" />
      </AppLayoutTwo>
    );
  }

  return (
    <AppLayoutTwo>
      <Routes>
        <Route
          path="auth"
          element={<PrivateRoute isAllowed={!user} redirectPath="/" />}
        >
          {renderRoutes(authRoutes)}
        </Route>
        <Route
          path="/"
          element={
            <PrivateRoute isAllowed={!!user} redirectPath="/auth/login" />
          }
        >
          {renderRoutes(mainRoutes)}
        </Route>
        <Route path="404" element={<NotFound />} />
      </Routes>
    </AppLayoutTwo>
  );
};

export default AppRouter;
