"use client";
import { useState } from "react";
import { PageJumper } from "@/components/dusk/navigation/page-jumper";

export default function PageJumperDemo() {
  const [page, setPage] = useState(12);
  return <PageJumper page={page} total={128} onChange={setPage} />;
}
