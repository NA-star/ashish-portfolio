import type { Metadata } from "next";
import { About } from "@/components/about/About";
import { Process } from "@/components/process/Process";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <About />
      <Process />
    </>
  );
}