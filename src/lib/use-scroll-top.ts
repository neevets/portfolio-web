import { useLayoutEffect } from "react";

export const useScrollTop = (key?: string) => {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [key]);
};
