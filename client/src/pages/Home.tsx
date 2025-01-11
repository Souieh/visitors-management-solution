import AppTopBar from "@/components/layout/AppTopBar";
import {
  CardButtonProps,
  CardButtonSkeleton,
} from "@/components/usable/CardButton";
import { Stack } from "@fluentui/react";
import {
  AppsFilled,
  CalendarCheckmarkFilled,
  CheckFilled,
  PeopleFilled,
  PersonAddFilled,
} from "@fluentui/react-icons";
import { CSSProperties, lazy, Suspense } from "react";

const CardButton = lazy(() => import("@/components/usable/CardButton"));

interface CardGrid extends CardButtonProps {
  flex?: CSSProperties["flex"];
  horizontal?: boolean | null;
  children?: CardGrid[] | null;
}

const items: CardGrid = {
  key: "1",
  horizontal: true,
  children: [
    {
      key: "Dashboard",
      color: "#03a9f4",
      children: [
        {
          key: "Dashboard",
          title: "Dashboard",
          href: "/dashboard",
          Icon: AppsFilled,
          color: "#03a9f4",
          flex: 2,
        },
        {
          key: "3",
          horizontal: true,
          flex: 1,
          children: [
            {
              key: "Visitors",
              title: "Visitors",
              href: "/visitors/all-visitors",
              Icon: PeopleFilled,
              color: "#ff9800",
            },
            {
              key: "Register Visitor",
              title: "Add Visitor",
              href: "/paramters",
              Icon: PersonAddFilled,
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
          horizontal: false,
          children: [
            {
              key: "guest-check-in-list",
              title: "New Check-in",
              href: "/check-in/check-in",
              hidden: ["office"],
              Icon: CheckFilled,
              color: "#00796B",
            },
            {
              key: "guest-check-in-form",
              title: "Checked-in visitors",
              href: "/check-in-list",
              Icon: CalendarCheckmarkFilled,
              color: "#00C853",
            },
          ],
        },
      ],
    },
  ],
};

const CardsGrid: React.FC<CardGrid> = ({ horizontal, children, ...rest }) => {
  if (children) {
    return (
      <Stack
        horizontal={!!horizontal}
        style={{
          height: "100%",
          width: "100%",
        }}
        tokens={{ childrenGap: 16 }}
        wrap
      >
        {children.map(({ key, ...rest }) => (
          <Stack.Item key={key} style={{ flex: 1 }}>
            <CardsGrid {...rest} key={key} />
          </Stack.Item>
        ))}
      </Stack>
    );
  } else {
    return (
      <Suspense fallback={<CardButtonSkeleton />}>
        <CardButton {...rest} className={"fadeScaeIn"} />
      </Suspense>
    );
  }
};
export default function HomePage() {
  return (
    <Stack
      verticalAlign="center"
      horizontalAlign="center"
      tokens={{ childrenGap: 24 }}
      className="fadeIn"
      style={{ flex: 1, height: "100%", width: "100%" }}
    >
      <Stack
        verticalAlign="stretch"
        horizontalAlign="stretch"
        tokens={{ childrenGap: 16 }}
        style={{
          padding: 16,
          height: "100%",
          width: "100%",
          maxWidth: "1000px",
        }}
      >
        <Stack.Item>
          <AppTopBar showBanner />
        </Stack.Item>
        <Stack.Item style={{ flex: 1, width: "100%" }}>
          <div style={{ width: "100%", height: "100%", minHeight: 500 }}>
            <CardsGrid {...items} />
          </div>
        </Stack.Item>
      </Stack>
    </Stack>
  );
}
