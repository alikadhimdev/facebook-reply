"use client";

import { Toaster } from "react-hot-toast";

export function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      reverseOrder={false}
      gutter={8}
      toastOptions={{
        className: "glass-morphism dark:text-white dark:bg-black/80",
        duration: 5000,
        style: {
          borderRadius: "12px",
          fontFamily: "var(--font-cairo)",
        },
      }}
    />
  );
}
