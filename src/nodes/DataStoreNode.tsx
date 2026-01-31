import type { NodeProps } from 'reactflow';
import { Handle, Position } from 'reactflow';

export default function DataStoreNode({ data }: NodeProps) {
  // Database shape: Matches reference image
  // Blue Outline (#1e40af), Light Blue Fill (#dbeafe/blue-100)

  // Helper to generate handles around the shape
  const handles = [
    { id: 't', pos: Position.Top, style: { top: '-2px', left: '50%' } },
    { id: 'tr', pos: Position.Top, style: { top: '3px', left: '80%' } },
    { id: 'r', pos: Position.Right, style: { top: '50%', right: '-2px' } },
    { id: 'br', pos: Position.Bottom, style: { bottom: '3px', left: '80%' } },
    { id: 'b', pos: Position.Bottom, style: { bottom: '-2px', left: '50%' } },
    { id: 'bl', pos: Position.Bottom, style: { bottom: '3px', left: '20%' } },
    { id: 'l', pos: Position.Left, style: { top: '50%', left: '-2px' } },
    { id: 'tl', pos: Position.Top, style: { top: '3px', left: '20%' } },
  ];

  return (
    <div className="relative group w-[100px] h-[100px] flex justify-center items-center">
      {/* SVG Cylinder */}
      <svg width="100" height="100" viewBox="0 0 100 100" className="absolute top-0 left-0 overflow-visible drop-shadow-sm z-0">
        {/* Body */}
        <path
          d="M5,20 V85 A45,15 0 0 0 95,85 V20"
          fill="#93c5fd"
          stroke="#1e3a8a"
          strokeWidth="2"
        />

        {/* Top Cap (Full Ellipse) */}
        <ellipse
          cx="50"
          cy="20"
          rx="45"
          ry="12"
          fill="#bfdbfe"
          stroke="#1e3a8a"
          strokeWidth="2"
        />
      </svg>

      {/* Label */}
      <div className="z-10 px-2 text-center text-xs font-bold text-slate-900 pointer-events-none mt-8 w-full break-words leading-tight">
        {data.label}
      </div>

      {/* Handles - 8 Points for flexible connection */}
      {handles.map((h) => (
        <Handle
          key={h.id}
          id={h.id}
          type="source" // reactflow handles are source/target agnostic if connectionMode=loose
          position={h.pos}
          className="!w-2 !h-2 !bg-black !border-none !opacity-0 group-hover:!opacity-100 transition-opacity"
          style={h.style}
        />
      ))}
      {/* Duplicate handles as targets? No, usually one handle per id is fine for both source/target in Loose mode. 
          But 'type' prop is required. ReactFlow warns if connecting source-source. 
          To support true "any to any", we ideally assume ConnectionMode.Loose is Set (which it is in DfdCanvas).
          The handles above are 'source'. To be safe, let's keep them 'source'. Or mixed.
          Actually, just making them generic handles.
      */}
    </div>
  );
}
