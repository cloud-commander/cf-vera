import { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: true,
  theme: "base",
  themeVariables: {
    primaryColor: "#0F172A",
    primaryTextColor: "#fff",
    primaryBorderColor: "#CAAF88",
    lineColor: "#CAAF88",
    secondaryColor: "#CAAF88",
    tertiaryColor: "#fff",
  },
});

interface MermaidDiagramProps {
  chart: string;
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      mermaid.contentLoaded();
    }
  }, [chart]);

  return (
    <div className="mermaid flex justify-center w-full" ref={ref}>
      {chart}
    </div>
  );
}
