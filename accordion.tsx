import * as React from "react";

type ItemProps = {
  value: string;
  children: React.ReactNode;
};

export function Accordion({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={`divide-y divide-slate-200 ${className}`}>{children}</div>;
}

export function AccordionItem({ children }: ItemProps) {
  return <div className="py-2">{children}</div>;
}

export function AccordionTrigger({ children }: React.PropsWithChildren) {
  return (
    <details className="group open:pb-2">
      <summary className="cursor-pointer list-none text-left font-medium text-slate-900">
        <span className="inline-block transition-colors group-open:text-sky-700">{children}</span>
      </summary>
      {/* Placeholder for content rendered by AccordionContent below */}
    </details>
  );
}

export function AccordionContent({ children }: React.PropsWithChildren) {
  // Render the content area below — consumers should place this right after the Trigger
  return <div className="mt-2 text-slate-600">{children}</div>;
}
