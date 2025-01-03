import { makeStyles, shorthands } from "@fluentui/react-components";

const useStyles = makeStyles({
  skeleton: {
    backgroundColor: "#e0e0e0",
    position: "relative",
    overflow: "hidden",
    borderRadius: "4px",
    "::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: "-150%",
      height: "100%",
      width: "150%",
      background:
        "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)",
      animation: "shimmer 1.5s infinite",
    },
  },
  skeletonContainer: {
    display: "flex",
    flexDirection: "column",
    rowGap: "10px",
    width: "300px",
    ...shorthands.padding("10px"),
  },
  skeletonTitle: {
    height: "20px",
    width: "70%",
  },
  skeletonLine: {
    height: "15px",
    width: "100%",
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

const FluentSkeleton = () => {
  const styles = useStyles();

  return (
    <div className={styles.skeletonContainer}>
      <div className={`${styles.skeleton} ${styles.skeletonTitle}`}></div>
      <div className={`${styles.skeleton} ${styles.skeletonLine}`}></div>
      <div className={`${styles.skeleton} ${styles.skeletonLine}`}></div>
      <div className={`${styles.skeleton} ${styles.skeletonLine}`}></div>
    </div>
  );
};

export default FluentSkeleton;
