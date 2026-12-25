"use client";

import { useState } from "react";
import {
  HugeiconsIcon,
  SearchIcon,
  CodeIcon,
  CheckIcon,
} from "@/components/icons";

interface ArchNode {
  id: string;
  name: string;
  url: string;
  type: "Root" | "Service" | "Location" | "Guide";
  theme: {
    bg: string;
    border: string;
    badge: string;
    text: string;
  };
  purpose: string;
  internalLinksTo: string[];
}

const NODES: ArchNode[] = [
  {
    id: "home",
    name: "Homepage (Brand Root)",
    url: "/",
    type: "Root",
    theme: {
      bg: "bg-[#0b1f10]/[0.06]",
      border: "border-white/[0.08]",
      badge: "bg-[#143c1f] text-[#f4f7ee]",
      text: "text-white",
    },
    purpose: "Primary brand entity, core service overviews, accreditations, social proof, and direct links to main service pillars.",
    internalLinksTo: ["/house-removals/", "/office-removals/", "/areas/camden/", "/contact"],
  },
  {
    id: "service-house",
    name: "House Removals (Core Service)",
    url: "/house-removals/",
    type: "Service",
    theme: {
      bg: "bg-white/[0.06]",
      border: "border-white/[0.08]",
      badge: "bg-[#e6ecdc] text-[#0b1f10]",
      text: "text-white",
    },
    purpose: "Dedicated commercial landing page targeting homeowner relocation, pricing factors, packaging add-ons, and local FAQs.",
    internalLinksTo: ["/areas/camden/", "/areas/croydon/", "/packing-services/", "/blog/moving-checklist/"],
  },
  {
    id: "service-office",
    name: "Office Relocation (B2B Service)",
    url: "/office-removals/",
    type: "Service",
    theme: {
      bg: "bg-white/[0.06]",
      border: "border-white/[0.08]",
      badge: "bg-[#e6ecdc] text-[#0b1f10]",
      text: "text-white",
    },
    purpose: "Commercial B2B page targeting corporate moves, weekend disruption management, server/IT moving, and compliance.",
    internalLinksTo: ["/areas/westminster/", "/storage/", "/contact"],
  },
  {
    id: "loc-camden",
    name: "Camden Area Hub (Local Intent)",
    url: "/areas/camden/",
    type: "Location",
    theme: {
      bg: "bg-white/25",
      border: "border-white/[0.08]",
      badge: "bg-[#e6ecdc] text-[#0b1f10]",
      text: "text-[#0b1f10]",
    },
    purpose: "Hyper-local landing page with real Camden parking suspension guidance, narrow street access tips, and localized reviews.",
    internalLinksTo: ["/house-removals/", "/man-and-van/", "/contact"],
  },
  {
    id: "guide-checklist",
    name: "Moving Checklist (Topical Content)",
    url: "/blog/moving-checklist/",
    type: "Guide",
    theme: {
      bg: "bg-white/[0.06]",
      border: "border-white/[0.08]",
      badge: "bg-[#7a5200] text-[#ffffff]",
      text: "text-[#7a5200]",
    },
    purpose: "Comprehensive informational asset guiding buyers 6 weeks before moving day, capturing top-of-funnel search intent.",
    internalLinksTo: ["/house-removals/", "/packing-services/", "/areas/camden/"],
  },
];

export function ArchitectureVisualizer() {
  const [selectedId, setSelectedId] = useState<string>("service-house");
  const selectedNode = NODES.find((n) => n.id === selectedId) || NODES[0];

  return (
    <div className="my-8 overflow-hidden rounded-[18px] bg-[#f4f6ef] text-[#0b1f10] p-6 md:p-8">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] text-[#0b1f10] px-3 py-1 text-xs font-semibold">
            <HugeiconsIcon icon={CodeIcon} size={14} />
            Visual Site Architecture
          </span>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
            Logical Local SEO URL & Silo Hierarchy
          </h3>
          <p className="mt-1 text-xs text-[#5a6156]">
            Click any node below to inspect its role, internal linking flow, and intent target.
          </p>
        </div>
      </div>

      {/* Visual Node Grid */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {NODES.map((node) => {
          const isSelected = selectedId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`flex flex-col text-left p-4 rounded-2xl border transition-all ${
                isSelected
                  ? "border-[#2e7d3c] bg-[#ffffff]"
                  : "border-transparent bg-[#ffffff] hover:bg-[#e6ecdc]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${node.theme.badge}`}>
                  {node.type}
                </span>
                <code className="text-[11px] font-mono text-[#5a6156]">{node.url}</code>
              </div>
              <span className="mt-2 font-display text-sm font-semibold text-white">
                {node.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Node Inspector Drawer */}
      <div className="mt-6 rounded-2xl bg-[#ffffff] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e3e7dc] pb-3">
          <div className="flex items-center gap-2">
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${selectedNode.theme.badge}`}>
              {selectedNode.type} Node
            </span>
            <h4 className="font-display text-base font-semibold text-white">
              {selectedNode.name}
            </h4>
          </div>
          <code className="rounded-lg bg-[#0b1f10]/[0.06] px-2.5 py-1 text-xs font-mono text-[#0b1f10]">
            {selectedNode.url}
          </code>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#4a544a]">
          <strong className="text-white">Page Purpose:</strong> {selectedNode.purpose}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#5a6156]">Contextual Outgoing Links:</span>
          {selectedNode.internalLinksTo.map((link) => (
            <span
              key={link}
              className="inline-flex items-center rounded-lg bg-[#0b1f10]/[0.06] border border-[#c9d0c2] px-2.5 py-1 text-xs font-mono text-[#2f3a2f]"
            >
              {link}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
