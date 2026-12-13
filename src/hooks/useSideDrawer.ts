import { useState } from "react";

export function useSideDrawer(initialOpen = false) {
  const [open, setOpen] = useState(initialOpen);

  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);
  const toggleDrawer = () => setOpen((prev) => !prev);

  return {
    open,
    openDrawer,
    closeDrawer,
    toggleDrawer,
  };
}
