import React from "react";

interface HtmlTagProps {
  name: string;
  closing?: boolean;
  selfClosing?: boolean;
  attr?: string;
  className?: string;
}

export default function HtmlTag({
  name,
  closing = false,
  selfClosing = false,
  attr,
  className = "",
}: HtmlTagProps) {
  return (
    <span
      aria-hidden="true"
      className={`font-mono select-none text-white/40 tracking-tight ${className}`}
    >
      {closing ? "</" : "<"}
      <span className="text-red-400/85">{name}</span>
      {!closing && attr ? (
        <span className="text-[--foreground]/65"> {attr}</span>
      ) : null}
      {selfClosing ? " />" : ">"}
    </span>
  );
}
