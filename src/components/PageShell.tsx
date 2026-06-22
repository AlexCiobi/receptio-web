import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Background from "./Background";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Background />
      <Navbar />
      <main className="relative z-[2]">{children}</main>
      <Footer />
    </>
  );
}
