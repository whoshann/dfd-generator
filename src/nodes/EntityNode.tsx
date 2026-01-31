import type { NodeProps } from 'reactflow';
import { Handle, Position } from 'reactflow';
import clsx from 'clsx';

export default function EntityNode({ data, selected }: NodeProps) {
    const handles = [
        { id: 't', pos: Position.Top, style: { top: '-2px', left: '50%' } },
        { id: 'tr', pos: Position.Top, style: { top: '-2px', left: '80%' } },
        { id: 'tl', pos: Position.Top, style: { top: '-2px', left: '20%' } },
        { id: 'r', pos: Position.Right, style: { top: '50%', right: '-2px' } },
        { id: 'b', pos: Position.Bottom, style: { bottom: '-2px', left: '50%' } },
        { id: 'br', pos: Position.Bottom, style: { bottom: '-2px', left: '80%' } },
        { id: 'bl', pos: Position.Bottom, style: { bottom: '-2px', left: '20%' } },
        { id: 'l', pos: Position.Left, style: { top: '50%', left: '-2px' } },
    ];

    return (
        <div className={clsx(
            "group px-6 py-4 shadow-sm rounded-sm border-2 bg-white min-w-[140px] text-center font-sans relative",
            selected ? "border-blue-500" : "border-black"
        )}>
            {handles.map((h) => (
                <Handle
                    key={h.id}
                    id={h.id}
                    type="source"
                    position={h.pos}
                    className="!w-2 !h-2 !bg-black !border-none !opacity-0 group-hover:!opacity-100 transition-opacity"
                    style={h.style}
                />
            ))}

            <div className="font-bold text-black pointer-events-none">{data.label}</div>
        </div>
    );
}
