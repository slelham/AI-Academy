"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DownloadButton({
  title,
  label,
}: {
  title: string;
  label: string;
}) {
  return (
    <Button
      variant="outline"
      className="w-full"
      onClick={() =>
        alert(
          `Demo download: "${title}"\n\nIn production, link to files in /public/downloads/`
        )
      }
    >
      <Download className="h-4 w-4 mr-2" />
      {label}
    </Button>
  );
}