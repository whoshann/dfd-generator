import type { NodeProps } from 'reactflow';
import { Handle, Position } from 'reactflow';
import clsx from 'clsx';

export default function ProcessNode({ data, selected }: NodeProps) {
    return (
        <div className={clsx(
            "w-32 h-32 shadow-sm rounded-full border-2 bg-white flex items-center justify-center relative",
            selected ? "border-blue-500" : "border-black"
        )}>
            <Handle type="target" position={Position.Top} id="t" className="!w-2.5 !h-2.5 !bg-black !border-none -top-1" />
            <Handle type="source" position={Position.Right} id="r" className="!w-2.5 !h-2.5 !bg-black !border-none -right-1" />
            <Handle type="source" position={Position.Bottom} id="b" className="!w-2.5 !h-2.5 !bg-black !border-none -bottom-1" />
            <Handle type="target" position={Position.Left} id="l" className="!w-2.5 !h-2.5 !bg-black !border-none -left-1" />

            <div className="font-bold text-black text-sm px-4 text-center word-wrap break-words leading-tight">{data.label}</div>
        </div>
    );
}
