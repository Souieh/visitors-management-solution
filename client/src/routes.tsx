import { lazy } from "react";
import PrivateRoute from "./components/PrivateRoute";
import logToConsole from "./utils/logger";

const HomePage = lazy(() => import("@/pages/Home"));
const NotFoundPage = lazy(() => import("@/pages/Home"));

const NewVisitorPage = lazy(() => import("@/pages/visitors/NewVisitor"));
const VisitorsListPage = lazy(() => import("@/pages/visitors/VisitorsList"));
const VisitorPage = lazy(() => import("@/pages/visitors/VisitorPage"));

const CheckInPage = lazy(() => import("@/pages/checkin/CheckIn"));
const CheckInListPage = lazy(() => import("@/pages/checkin/CheckInList"));

const LoginPage = lazy(() => import("@/pages/auth/login"));
const RegisterPage = lazy(() => import("@/pages/auth/register"));
const DashboardPage = lazy(() => import("./pages/Dashboard"));

export interface AppRoute {
  path: string;
  name?: string;
  element?: React.FC<any>;
  elementProps?: any;
  auth?: boolean; // Custom property to indicate if a route requires authentication
  children?: AppRoute[];
}

export const authRoutes: AppRoute[] = [
  {
    path: "login",
    element: LoginPage,
  },
  {
    path: "register",
    element: RegisterPage,
  },
  {
    path: "*",
    element: PrivateRoute,
    elementProps: { isAllowed: false, redirectPath: "/auth/login" },
  },
];

export const mainRoutes: AppRoute[] = [
  {
    path: "/",
    name: "Home",
    element: HomePage,
  },
  {
    path: "dashboard",
    name: "Dashboard",
    element: DashboardPage,
  },
  {
    path: "check-in",
    children: [
      {
        path: "check-in",
        name: "Check in",
        element: CheckInPage,
      },
      {
        path: "check-in/all-checked-in",
        element: CheckInListPage,
      },
      {
        path: ":checkInId",
        element: CheckInListPage,
      },
    ],
  },
  {
    path: "visitors",
    children: [
      {
        path: "all-visitors",
        element: VisitorsListPage,
      },
      {
        path: ":visitorId",
        element: VisitorPage,
      },
      {
        path: "new-visitor",
        element: NewVisitorPage,
      },
    ],
  },
  {
    path: "*",
    element: NotFoundPage,
  },
];

export const locateRoute = (
  pathname: string,
  routes: AppRoute[],
  parent?: string
): AppRoute | undefined | null => {
  for (let r of routes) {
    if (r.children) {
      const res = locateRoute(pathname, r.children, r.path);
      if (!res) {
        return res;
      }
    } else {
      if ((parent ?? "/") + r.path === pathname) {
        logToConsole(r);
        return r;
      }
    }
  }
};

export default { authRoutes, mainRoutes };
