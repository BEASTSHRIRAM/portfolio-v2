"use client";

import { Code2, Cpu, GitBranch, Terminal } from "lucide-react";
import { DraggableSticker } from "@/components/decor/DraggableSticker";
import { useDraggableEnabled } from "@/components/decor/useDraggable";

const items = [
  { id: "branch", Icon: GitBranch, top: "24%", right: "2%", rotate: -14 },
  { id: "cpu", Icon: Cpu, top: "54%", left: "1.5%", rotate: 11 },
  { id: "code", Icon: Code2, top: "74%", right: "2.5%", rotate: 9 },
  { id: "term", Icon: Terminal, top: "89%", left: "2%", rotate: -10 },
];

export function ScatterDecor() {
  const draggable = useDraggableEnabled();

  return (
    <div
      className="pointer-events-none absolute inset-0 z-30 hidden xl:block"
      aria-hidden="true"
    >
      {items.map(({ id, Icon, ...position }) => (
        <div key={id} data-gsap-parallax>
          <DraggableSticker
            id={id}
            Icon={Icon}
            {...position}
            draggable={draggable}
          />
        </div>
      ))}
    </div>
  );
}
