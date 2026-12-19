"use client";

import ShowcaseKiosk from "@/components/ShowcaseKiosk";

export default function KioskPage() {
  return <ShowcaseKiosk onExit={() => window.location.assign("/")} />;
}
