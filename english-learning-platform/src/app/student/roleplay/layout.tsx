"use client";
import React from "react";
import { SpeechProvider } from "@/components/roleplay/speech";

/** Giọng đọc AI (Web Speech API) dùng chung cho danh sách gian và trang luyện. */
export default function RolePlayLayout({ children }: { children: React.ReactNode }) {
  return <SpeechProvider>{children}</SpeechProvider>;
}
