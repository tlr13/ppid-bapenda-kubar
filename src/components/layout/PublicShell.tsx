import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AccessibilityWidget from "../widgets/AccessibilityWidget";
import AssistantChatbot from "../widgets/AssistantChatbot";

export default function PublicShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <AccessibilityWidget />
      <AssistantChatbot />
    </>
  );
}
