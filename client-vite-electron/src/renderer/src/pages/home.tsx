"use client";

import AppTopBar from "@/components/layout/AppTopBar";
import {
  IButtonStyles,
  IconButton,
  Stack,
  Theme,
  getTheme,
} from "@fluentui/react";
import { Text } from "@fluentui/react-components";
import {
  AppsFilled,
  CalendarCheckmarkFilled,
  CheckFilled,
  FluentIcon,
  PenFilled,
  PeopleFilled,
  PersonAddFilled,
} from "@fluentui/react-icons";
import { FC } from "react";
import { Link } from "react-router-dom";

interface CardLink {
  key: KeyType | string | number;
  title?: string | null;
  href?: string | null;
  hidden?: string[];
  icon?: FluentIcon | null;
  color?: string | null;
  horizontal?: boolean | null;
  children?: CardLink[] | null;
}

const buttonStyles = (
  color: string | undefined | null,
  theme: Theme
): IButtonStyles => ({
  root: {
    width: "100%",
    height: "100%",
    transition: "transform 0.2s,color 0.3s,backgroundColor 0.3s,opacity 0.2s",
    backdropFilter: "blur(10px)",
    backgroundColor: color ?? "rgba(255, 255, 255, 0.7)",
    color: "#fff",
    borderRadius: 4,
    border: `1px solid ${color ?? "rgba(255, 255, 255, 0.7)"}`,
    boxShadow: theme.effects.elevation8,
  },
  rootHovered: {
    color: color ?? "rgba(255, 255, 255, 0.7)",
    transform: "scale(1.02)",
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    border: `1px solid ${color ?? "rgba(255, 255, 255, 0.7)"}`,
    boxShadow: theme.effects.elevation16,
  },
  rootPressed: {
    color: color ?? "rgba(255, 255, 255, 0.7)",
    opacity: 0.8,
    transform: "scale(1)",
    backgroundColor: "rgba(255, 255, 255, 0.0)",
    border: `2px solid ${color ?? "rgba(255, 255, 255, 0.7)"}`,
    boxShadow: theme.effects.elevation8,
  },
});

const cards: CardLink = {
  key: "1",
  horizontal: true,
  children: [
    {
      key: "Dashboard",
      title: "Dashboard",
      href: "/dashboard",
      icon: AppsFilled,
      color: "#03a9f4",
      children: [
        {
          key: "Dashboard",
          title: "Dashboard",
          href: "/dashboard",
          icon: AppsFilled,
          color: "#03a9f4",
        },
        {
          key: "3",
          horizontal: true,
          children: [
            {
              key: "Visitors",
              title: "Visitors",
              href: "/visitors/all-visitors",
              icon: PeopleFilled,
              color: "#ff9800",
            },
            {
              key: "Register Visitor",
              title: "Add Visitor",
              href: "/paramters",
              icon: PersonAddFilled,
              color: "#009688",
            },
          ],
        },
      ],
    },
    {
      key: "2",
      horizontal: false,
      children: [
        {
          key: "guest-check-in",
          horizontal: true,
          children: [
            {
              key: "guest-check-in-list",
              title: "New Check-in",
              href: "/check-in/check-in",
              hidden: ["office"],
              icon: CheckFilled,
              color: "#4caf50",
            },
            {
              key: "guest-check-in-form",
              title: "Checked-in visitors",
              href: "/check-in-list",
              icon: CalendarCheckmarkFilled,
              color: "#4caf50",
            },
          ],
        },
        {
          key: "Apointments",
          horizontal: true,
          children: [
            {
              key: "apointments",
              title: "Schedule Appoinment",
              href: "/apointments",
              hidden: ["agent"],
              icon: PenFilled,
              color: "#4caf50",
            },
            {
              key: "new-apointments",
              title: "Apointments",
              href: "/apointments",
              icon: CalendarCheckmarkFilled,
              color: "#4caf50",
            },
          ],
        },
      ],
    },
  ],
};
const CardsGrid: FC<CardLink> = ({
  title,
  href,
  icon: Icon,
  color,
  horizontal,
  children,
}) => {
  const theme = getTheme();
  if (children) {
    return (
      <Stack
        horizontal={!!horizontal}
        style={{
          height: "100%",
          width: "100%",
        }}
        tokens={{ childrenGap: 8 }}
        wrap
      >
        {children.map(({ key, ...rest }) => (
          <Stack.Item
            key={key}
            styles={{
              root: {
                flex: 1,
              },
            }}
          >
            <CardsGrid {...rest} key={key} />
          </Stack.Item>
        ))}
      </Stack>
    );
  } else {
    return (
      <Link to={href ?? "/"} prefetch="intent">
        <IconButton styles={buttonStyles(color, theme)}>
          <Stack
            verticalAlign="center"
            horizontalAlign="center"
            styles={{
              root: {
                width: "100%",
                height: "100%",
                padding: 16,
                position: "relative",
              },
            }}
            tokens={{ childrenGap: 16 }}
          >
            {Icon && <Icon fontSize={48} />}
            <Text size={600} align="center">
              {title}
            </Text>
          </Stack>
        </IconButton>
      </Link>
    );
  }
};
export default function HomePage() {
  return (
    <Stack
      verticalAlign="center"
      horizontalAlign="center"
      tokens={{ childrenGap: 16 }}
      className="fadeIn"
      style={{ width: "100%", height: "100%" }}
    >
      <Stack
        verticalAlign="stretch"
        horizontalAlign="stretch"
        tokens={{ childrenGap: 16 }}
        style={{ padding: 16 }}
      >
        <Stack.Item>
          <AppTopBar showBanner />
        </Stack.Item>
        <Stack.Item style={{ flex: 1 }}>
          <div style={{ width: "100%", height: "100%", minHeight: 500 }}>
            <CardsGrid {...cards} key={cards.key} />
          </div>
        </Stack.Item>
      </Stack>
    </Stack>
  );
}
