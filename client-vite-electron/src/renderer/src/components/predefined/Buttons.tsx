import { Button, ButtonProps } from "@fluentui/react-components";
import {
  ArrowClockwiseFilled,
  ArrowClockwiseRegular,
  bundleIcon,
  CheckFilled,
  CheckRegular,
  DismissCircleFilled,
  DismissCircleRegular,
  DoorArrowLeftFilled,
  DoorArrowLeftRegular,
} from "@fluentui/react-icons";
import React from "react";

// Bundled Icons
const CloseIcon = bundleIcon(DoorArrowLeftFilled, DoorArrowLeftRegular);
const DismissIcon = bundleIcon(DismissCircleFilled, DismissCircleRegular);
const RefreshIcon = bundleIcon(ArrowClockwiseFilled, ArrowClockwiseRegular);
const OkIcon = bundleIcon(CheckFilled, CheckRegular);

// Close Button
export const CloseButton: React.FC<ButtonProps> = (props) => {
  return (
    <Button icon={<CloseIcon />} {...props}>
      Close
    </Button>
  );
};

// Dismiss Button
export const DismissButton: React.FC<ButtonProps> = (props) => {
  return (
    <Button icon={<DismissIcon />} {...props}>
      Dismiss
    </Button>
  );
};

// Refresh Button
export const RefreshButton: React.FC<ButtonProps> = (props) => {
  return (
    <Button icon={<RefreshIcon />} {...props}>
      Refresh
    </Button>
  );
};

// Ok Button
export const OkButton: React.FC<ButtonProps> = (props) => {
  return (
    <Button icon={<OkIcon />} appearance="primary" {...props}>
      Refresh
    </Button>
  );
};
