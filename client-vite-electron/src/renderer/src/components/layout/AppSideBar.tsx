"use client";
import { Separator, Stack } from "@fluentui/react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Button,
  Overflow,
  OverflowItem,
  Tab,
  TabList,
} from "@fluentui/react-components";
import {
  AppsFilled,
  AppsRegular,
  bundleIcon,
  CalendarCheckmarkFilled,
  CalendarCheckmarkRegular,
  CheckRegular,
  HomeFilled,
  HomeRegular,
  ListRegular,
  PeopleFilled,
  PeopleRegular,
  PersonAddRegular,
  SettingsFilled,
  SettingsRegular,
  SignOutFilled,
  SignOutRegular,
} from "@fluentui/react-icons";

import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AppBanner from "./AppBanner";

const HomeIcon = bundleIcon(HomeFilled, HomeRegular);
const DashboardIcon = bundleIcon(AppsFilled, AppsRegular);
const AppointmentIcon = bundleIcon(
  CalendarCheckmarkFilled,
  CalendarCheckmarkRegular
);
const VisitorsIcon = bundleIcon(PeopleFilled, PeopleRegular);

const LogOutIcon = bundleIcon(SignOutFilled, SignOutRegular);
const SettingsIcon = bundleIcon(SettingsFilled, SettingsRegular);

type LinkType = {
  title: string;
  path: string;
  icon: React.ReactElement;

  children?: LinkType[];
};

const links: LinkType[] = [
  { title: "Home", path: "/", icon: <HomeIcon /> },
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: <DashboardIcon />,
  },
  {
    title: "Appointments",
    path: "/appointments",
    icon: <AppointmentIcon />,
  },
  {
    title: "Visitors",
    path: "/visitors/all-visitors",
    icon: <VisitorsIcon />,
  },
  {
    path: "/visitors/new-visitor",
    title: "New visitor",
    icon: <PersonAddRegular />,
  },
  {
    title: "All the visits",
    path: "/check-in/all-checked-in",
    icon: <ListRegular />,
  },
  {
    path: "/check-in/check-in",
    title: "New visit",
    icon: <CheckRegular />,
  },
];

const LinksMenu = () => {
  const navigate = useNavigate();
  const pathname = useLocation();

  // Helper function to render links recursively
  const renderLinks = (links: LinkType[]) => {
    return (
      <Accordion collapsible>
        {links.map(({ title, path, icon, children }) => (
          <AccordionItem value={path} key={path}>
            <AccordionHeader>
              <Tab
                value={path}
                icon={icon}
                onClick={() => navigate(path, { viewTransition: true })}
              >
                {title}
              </Tab>
            </AccordionHeader>
            {children && (
              <Stack styles={{ root: { marginLeft: 16 } }}>
                {renderLinks(children)}
              </Stack>
            )}
          </AccordionItem>
        ))}
      </Accordion>
    );
  };

  return (
    <Stack styles={{ root: { width: "100%" } }}>
      <Overflow minimumVisible={2}>
        <TabList
          vertical
          appearance="subtle"
          selectedValue={pathname}
          style={{ marginBottom: 8 }}
        >
          {links.map(({ title, path, icon, children }) => {
            // Render collapsible section if the item has children
            if (children) {
              return (
                <Accordion collapsible key={path}>
                  <AccordionItem value={path}>
                    {/* Accordion Header */}
                    <AccordionHeader>
                      <Stack horizontal verticalAlign="center">
                        {icon}
                        <span style={{ marginLeft: 8 }}>{title}</span>
                      </Stack>
                    </AccordionHeader>

                    {/* Accordion Panel */}
                    <AccordionPanel>
                      <TabList
                        vertical
                        appearance="filled-circular"
                        selectedValue={pathname}
                        style={{ marginLeft: 16 }}
                        size="large"
                      >
                        {children.map((child) => (
                          <Tab
                            key={child.path}
                            value={child.path}
                            icon={child.icon}
                            onClick={() =>
                              navigate(child.path, { viewTransition: true })
                            }
                          >
                            {child.title}
                          </Tab>
                        ))}
                      </TabList>
                    </AccordionPanel>
                  </AccordionItem>
                </Accordion>
              );
            }

            // Render a direct navigation Tab if the item has no children
            return (
              //@ts-ignore
              <OverflowItem key={path} value={path}>
                <Tab
                  key={path}
                  value={path}
                  icon={icon}
                  onClick={() => navigate(path, { viewTransition: true })}
                >
                  {title}
                </Tab>
              </OverflowItem>
            );
          })}
        </TabList>
      </Overflow>
    </Stack>
  );
};
export const AppActions = () => {
  const { logout } = useAuth();

  const actions = [
    {
      key: "Sign out",
      title: "Sign out",
      onClick: logout,
      icon: <LogOutIcon />,
    },
    {
      key: "Settings",
      title: "Settings",
      onClick: () => {},
      icon: <SettingsIcon />,
    },
  ];
  return (
    <Stack
      horizontal
      horizontalAlign="center"
      verticalAlign="center"
      styles={{ root: { width: "100%" } }}
      tokens={{ childrenGap: 8 }}
    >
      {actions.map(({ title, icon, key, onClick, ...rest }) => (
        <Stack.Item key={key}>
          <Button icon={icon} onClick={onClick} {...rest} appearance="subtle">
            {title}
          </Button>
        </Stack.Item>
      ))}
    </Stack>
  );
};
const AppSideBar = () => {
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
      <Stack.Item styles={{ root: { flex: 1 } }}>
        <LinksMenu />
      </Stack.Item>
      <Separator />
      <Stack.Item>
        <AppActions />
      </Stack.Item>
    </Stack>
  );
};

export default AppSideBar;
