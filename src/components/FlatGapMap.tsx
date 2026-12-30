"use client";

import { useEffect, useState } from "react";
import { map } from "@/lib/art/map";

/**
 * The drive into Flat Gap. The hills, creeks and roads are a static image
 * (public/map/flat-gap.svg); the route, pins and labels are drawn here on the
 * same coordinates so they use the site's fonts. The viewBox crops to the
 * middle of the drawing so the labels stay readable on a phone.
 */
const VIEW = { x: 250, y: 300, w: 760, h: 860 };

function Shield({ x, y, n }: { x: number; y: number; n: string }) {
  const w = n.length * 19 + 26;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-21} width={w} height={42} rx={9} fill="#fff" stroke="var(--ink)" strokeWidth={3} />
      <text textAnchor="middle" dy="0.36em" fontSize={28} fontWeight={800} fill="var(--ink)" fontFamily="var(--font-sans)">
        {n}
      </text>
    </g>
  );
}

function Label({ x, y, children, size = 22, anchor = "start", weight = 600, color = "var(--ink-soft)", italic = false, rotate = 0 }: {
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  color?: string;
  italic?: boolean;
  rotate?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={color}
      fontStyle={italic ? "italic" : undefined}
      fontFamily={italic ? "var(--font-serif)" : "var(--font-sans)"}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
      paintOrder="stroke"
      stroke="var(--paper)"
      strokeWidth={6}
      strokeLinejoin="round"
    >
      {children}
    </text>
  );
}

const DRIVE = "L577.8 650.7 L590.4 638.7 L661.5 580.3 L634.3 554.6";

// The highlighted way in, for towns that don't come up KY 689 from the south.
const fromEast =
  "M1010.5 929.7 L983 913.7 L941.5 895.1 L916.2 885.8 L878.6 867.3 L868.2 859.1 L844.6 835.4 L826.1 821.5 L804.9 808.5 L759.4 783.5 L659.6 723 L626.7 698.7 " +
  DRIVE;
const fromNorth =
  "M550.5 278.6 L550.9 289.3 L555.4 321 L555.8 331.7 L554.7 342.3 L549.4 363.9 L532.9 419 L527 441.6 L518.1 485.3 L516 499.6 L516.3 509.5 L519.3 523.3 L534.3 554.9 L536.4 570.4 L533.2 595.5 L534.5 602.8 L538 610 L546.1 619.4 " +
  DRIVE;

export default function FlatGapMap() {
  const [cx, cy] = map.church;
  const [sx, sy] = map.school;
  const [town, setTown] = useState("Paintsville");

  useEffect(() => {
    const onToggle = (e: Event) => {
      const el = e.target as HTMLDetailsElement;
      if (el.open && el.dataset.from) setTown(el.dataset.from);
    };
    document.addEventListener("toggle", onToggle, true);
    return () => document.removeEventListener("toggle", onToggle, true);
  }, []);

  const side = town === "Martha" ? "north" : town === "Blaine" || town === "Louisa" ? "east" : "south";
  const route = side === "north" ? fromNorth : side === "east" ? fromEast : map.route;
  return (
    <svg
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
      className="block h-auto w-full"
      role="img"
      aria-label={`Map of Flat Gap showing the way from ${town} to the church on Flat Gap Drive.`}
    >
      <rect x={VIEW.x} y={VIEW.y} width={VIEW.w} height={VIEW.h} fill="var(--paper)" />
      <image href="/map/flat-gap.svg" x={0} y={0} width={map.VW} height={map.VH} />

      <path d={route} fill="none" stroke="var(--brick)" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 14" />

      <Label x={730} y={850} rotate={33} italic size={28} color="var(--creek)" weight={500}>
        Lower Laurel Creek
      </Label>
      <Shield x={604} y={896} n="689" />
      <Shield x={553} y={340} n="689" />
      <Shield x={930} y={884} n="1092" />
      <Shield x={330} y={573} n="1092" />

      <circle cx={sx} cy={sy} r={9} fill="var(--ink-soft)" />
      <Label x={sx - 16} y={sy - 4} size={26} anchor="end">Flat Gap</Label>
      <Label x={sx - 16} y={sy + 24} size={26} anchor="end">Elementary</Label>

      <circle cx={618} cy={659} r={9} fill="var(--ink-soft)" />
      <Label x={634} y={668} size={26}>Wildcat Grocery</Label>

      <g transform={`translate(${cx} ${cy})`}>
        <circle r={30} fill="var(--brick)" opacity={0.18} />
        <circle r={15} fill="var(--brick)" stroke="var(--paper)" strokeWidth={4} />
      </g>
      <Label x={cx + 34} y={cy - 22} size={36} weight={800} color="var(--ink)">
        Flat Gap Baptist
      </Label>
      <Label x={cx + 34} y={cy + 12} size={26} color="var(--ink-soft)">
        75 Flat Gap Drive
      </Label>

      {side === "south" && (
        <Label x={515} y={1140} size={27} color="var(--brick)" weight={700}>
          {`From ${town} and KY 172 ↓`}
        </Label>
      )}
      {side === "east" && (
        <Label x={995} y={965} size={27} color="var(--brick)" weight={700} anchor="end">
          {`From ${town} and KY 201 →`}
        </Label>
      )}
      {side === "north" && (
        <Label x={595} y={335} size={27} color="var(--brick)" weight={700}>
          {"↑ From Martha"}
        </Label>
      )}
    </svg>
  );
}
