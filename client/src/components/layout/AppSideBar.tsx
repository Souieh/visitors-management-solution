import { Separator, Stack } from "@fluentui/react";
import { Overflow, Tab, TabList } from "@fluentui/react-components";
import {
  AppsFilled,
  AppsRegular,
  bundleIcon,
  HomeFilled,
  HomeRegular,
  PeopleCheckmarkFilled,
  PeopleCheckmarkRegular,
  PeopleFilled,
  PeopleRegular,
  PersonAddFilled,
  PersonAddRegular,
  PersonSquareCheckmarkFilled,
  PersonSquareCheckmarkRegular,
} from "@fluentui/react-icons";

import { useLayout } from "@/context/LayoutContext";
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AppBanner from "./AppBanner";

const HomeIcon = bundleIcon(HomeFilled, HomeRegular);
const DashboardIcon = bundleIcon(AppsFilled, AppsRegular);
const NewVisitorIcon = bundleIcon(PersonAddFilled, PersonAddRegular);
const VisitorsIcon = bundleIcon(PeopleFilled, PeopleRegular);
const NewCheckInIcon = bundleIcon(
  PersonSquareCheckmarkFilled,
  PersonSquareCheckmarkRegular
);
const CheckInListIcon = bundleIcon(
  PeopleCheckmarkFilled,
  PeopleCheckmarkRegular
);

type LinkType = {
  title: string;
  path: string;
  icon: React.ReactElement;
};

const links: LinkType[] = [
  { title: "Home", path: "/", icon: <HomeIcon /> },
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: <DashboardIcon />,
  },
  {
    path: "/visitors/new-visitor",
    title: "New visitor",
    icon: <NewVisitorIcon />,
  },
  {
    title: "All Visitors",
    path: "/visitors/all-visitors",
    icon: <VisitorsIcon />,
  },
  {
    path: "/check-in/check-in",
    title: "New check-in",
    icon: <NewCheckInIcon />,
  },
  {
    title: "All the visits",
    path: "/check-in/all-checked-in",
    icon: <CheckInListIcon />,
  },
];

const LinksMenu = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <Stack styles={{ root: { width: "100%" } }}>
      <Overflow minimumVisible={2}>
        <TabList vertical appearance="subtle" selectedValue={pathname}>
          {links.map(({ title, path, icon }) => (
            <Tab
              key={path}
              value={path}
              icon={icon}
              onClick={() => navigate(path, { viewTransition: true })}
            >
              {title}
            </Tab>
          ))}
        </TabList>
      </Overflow>
    </Stack>
  );
};
const AppSideBar = () => {
  const { screenType, isSidebarVisible } = useLayout();

  if (screenType === "mobile" && !isSidebarVisible) {
    return null; // Hide sidebar on mobile if not visible
  }

  return (
    <Stack
      horizontalAlign="stretch"
      verticalAlign="start"
      styles={{
        root: {
          height: "100%",
          width: "100%",
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255, 255, 255, 0.2)",
        },
      }}
    >
      <Stack.Item>
        <AppBanner />
      </Stack.Item>
      <Separator />
      <Stack.Item style={{ flex: 1 }}>
        <LinksMenu />
      </Stack.Item>
      <Separator />
      <Stack.Item></Stack.Item>
    </Stack>
  );
};

export default AppSideBar;
