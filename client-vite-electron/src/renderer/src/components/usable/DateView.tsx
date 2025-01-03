import { format } from "date-fns";
import React from "react";

// Define the DateViewProps interface for typing
interface DateViewProps {
  date: string | Date; // Accept both string or Date
  formatString?: string; // Optional format string, defaults to "MMM dd, yyyy HH:mm:ss"
  hideDate?: boolean; // Flag to hide the date
  hideTime?: boolean; // Flag to hide the time
}

const DateView: React.FC<DateViewProps> = ({
  date,
  formatString = "MMM dd, yyyy HH:mm:ss",
  hideDate = false,
  hideTime = false,
}) => {
  // Convert date string to Date object if it's a string
  const dateObj = typeof date === "string" ? new Date(date) : date;

  // Check if the date is valid
  if (isNaN(dateObj.getTime())) {
    return <span style={{ color: "red" }}>Invalid date</span>;
  }

  // Determine whether to display the date or time based on hideDate and hideTime flags
  let modifiedFormatString = formatString;

  if (hideDate) {
    modifiedFormatString = modifiedFormatString
      .replace(/yyyy|MM|dd/g, "")
      .trim();
  }

  if (hideTime) {
    modifiedFormatString = modifiedFormatString.replace(/HH|mm|ss/g, "").trim();
  }

  // Format the date using date-fns
  const formattedDate = format(dateObj, modifiedFormatString);

  return <span>{formattedDate}</span>;
};

export default DateView;
