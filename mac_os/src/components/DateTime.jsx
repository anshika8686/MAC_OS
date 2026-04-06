import React from "react";

function DateTime() {
  const now = new Date();

  // Format parts: weekday, month, day, hour, minute
  const options = {
    weekday: "short", // e.g. Wed
    month: "short",   // e.g. Jan
    day: "numeric",   // e.g. 7
    hour: "numeric",
    minute: "numeric",
    hour12: true      // ensures a.m./p.m. format
  };

  const formatted = new Intl.DateTimeFormat("en-US", options).format(now);

  // Adjust spacing to match "Wed Jan7 12:21 p.m"
  // Intl.DateTimeFormat gives "Wed, Jan 7, 12:21 PM"
  const customFormatted = formatted
    .replace(",", "")       // remove commas
    .replace("AM", "a.m")   // lowercase AM
    .replace("PM", "p.m");  // lowercase PM

  return <div>{customFormatted}</div>;
}

export default DateTime;
