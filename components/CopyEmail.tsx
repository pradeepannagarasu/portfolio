"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const CopyEmail = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="btn btn-ghost" onClick={copy}>
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
};

export default CopyEmail;
