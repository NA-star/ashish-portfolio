"use client";

import dynamic from "next/dynamic";

// 3D sirf browser mein load hota hai (server par nahi)
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

export function HeroSceneLoader() {
  return <HeroScene />;
}