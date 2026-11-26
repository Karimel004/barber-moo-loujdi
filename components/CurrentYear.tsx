"use client";

import * as React from "react";

export function CurrentYear() {
  const [year, setYear] = React.useState(2026);

  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}