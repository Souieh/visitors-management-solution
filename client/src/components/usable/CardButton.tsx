import {
  IButtonStyles,
  IconButton,
  Stack,
  Theme,
  getTheme,
} from "@fluentui/react";
import { Text, makeStyles, shorthands } from "@fluentui/react-components";
import { FluentIcon } from "@fluentui/react-icons";
import React from "react";
import { Link } from "react-router-dom";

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
    borderRadius: 6,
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

const useSkeletonStyles = makeStyles({
  skeletonContainer: {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    borderRadius: "16px",
    border: "1px solid rgba(255, 255, 255, 0.7)",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    position: "relative",
    overflow: "hidden",

    ...shorthands.padding("16px"),
  },
  skeletonIcon: {
    width: "48px",
    height: "48px",
    backgroundColor: "#e0e0e0",
    borderRadius: "50%",
    position: "relative",
    overflow: "hidden",
    "::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: "-150%",
      width: "150%",
      height: "100%",
      background:
        "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)",
      animation: "shimmer 1.5s infinite",
    },
  },
  skeletonText: {
    width: "70%",
    height: "20px",
    backgroundColor: "#e0e0e0",
    borderRadius: "4px",
    position: "relative",
    overflow: "hidden",
    "::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: "-150%",
      width: "150%",
      height: "100%",
      background:
        "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)",
      animation: "shimmer 1.5s infinite",
    },
  },
  "@keyframes shimmer": {
    from: {
      transform: "translateX(-150%)",
    },
    to: {
      transform: "translateX(150%)",
    },
  },
});

export const CardButtonSkeleton = () => {
  const styles = useSkeletonStyles();

  return (
    <div className={styles.skeletonContainer}>
      <div className={styles.skeletonIcon}></div>
      <div className={styles.skeletonText}></div>
    </div>
  );
};
export type CardButtonProps = {
  key: React.Key;
  title?: string | null;
  href?: string | null;
  hidden?: string[];
  Icon?: FluentIcon | null;
  color?: string | null;
  className?: string;
};

const CardButton = (props: CardButtonProps) => {
  const { title, href, Icon: Icon, color, className } = props;
  const theme = getTheme();
  return (
    <Link to={href ?? "/"} prefetch="intent" className={className ?? ""}>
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
};

export default CardButton;
