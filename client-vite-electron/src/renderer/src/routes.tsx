import { lazy } from "react";
import PrivateRoute from "./components/PrivateRoute";
import NotFound from "./pages/notfound";

const HomePage = lazy(() => import("@/pages/home"));

const NewVisitorPage = lazy(() => import("@/pages/visitors/NewVisitor"));
const VisitorsListPage = lazy(() => import("@/pages/visitors/VisitorsList"));
const VisitorPage = lazy(() => import("@/pages/visitors/VisitorPage"));

const CheckInPage = lazy(() => import("@/pages/checkin/CheckIn"));
const CheckInListPage = lazy(() => import("@/pages/checkin/CheckInList"));

const LoginPage = lazy(() => import("@/pages/auth/login"));
const RegisterPage = lazy(() => import("@/pages/auth/register"));
const DashboardPage = lazy(() => import("./pages/auth/login"));

export interface AppRoute {
  path: string;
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
    element: HomePage,
  },
  {
    path: "dashboard",
    element: DashboardPage,
  },
  {
    path: "check-in",
    children: [
      {
        path: "check-in",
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
    element: NotFound,
  },
];

export default { authRoutes, mainRoutes };
