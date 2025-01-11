import React, { createContext, useContext, useEffect, useState } from "react";

type ScreenType = "mobile" | "tablet" | "desktop";

interface LayoutContextProps {
  screenType: ScreenType;
  layoutMode: "light" | "dark";
  isSidebarVisible: boolean;
  toggleSidebar: () => void;
  setLayoutMode: (mode: "light" | "dark") => void;
}

const LayoutContext = createContext<LayoutContextProps | undefined>(undefined);

export const LayoutProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [screenType, setScreenType] = useState<ScreenType>("desktop");
  const [isSidebarVisible, setSidebarVisible] = useState(false);
  const [layoutMode, setLayoutMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    const updateScreenType = () => {
      const width = window.innerWidth;
      if (width <= 768) setScreenType("mobile");
      else if (width <= 1024) setScreenType("tablet");
      else setScreenType("desktop");
    };

    // Initial check
    updateScreenType();

    // Add resize listener
    window.addEventListener("resize", updateScreenType);

    // Cleanup listener
    return () => window.removeEventListener("resize", updateScreenType);
  }, []);

  const toggleSidebar = () => setSidebarVisible((prev) => !prev);

  return (
    <LayoutContext.Provider
      value={{
        screenType,
        layoutMode,
        isSidebarVisible,
        toggleSidebar,
        setLayoutMode,
      }}
    >
      {children}
    </LayoutContext.Provider>
  );
};

export const useLayout = () => {
  const context = useContext(LayoutContext);
  if (!context) {
    throw new Error("useLayout must be used within a LayoutProvider");
  }
  return context;
};
