import { useState, useRef, useEffect } from 'react';
import type { ReactNode } from 'react';

interface LayoutProps {
    left: ReactNode;
    right: ReactNode;
    onExportPng: () => void;
    onExportPdf: () => void;
    isAutoLayout: boolean;
    onToggleAutoLayout: () => void;
}

export default function Layout({ left, right, onExportPng, onExportPdf, isAutoLayout, onToggleAutoLayout }: LayoutProps) {
    const [leftWidth, setLeftWidth] = useState(400);
    const isDragging = useRef(false);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isDragging.current) {
                // Limit width to min 200px and max 50% screen
                const newWidth = Math.max(200, Math.min(e.clientX, window.innerWidth - 200));
                setLeftWidth(newWidth);
            }
        };
        const handleMouseUp = () => {
            isDragging.current = false;
            document.body.style.cursor = 'default';
            document.body.style.userSelect = 'auto';
        };
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);

    return (
        <div className="h-screen flex flex-col overflow-hidden font-sans">
            <header className="bg-white border-b border-gray-200 h-14 flex items-center justify-between px-6 shadow-sm z-10">
                <div className="font-bold text-xl text-gray-800 flex items-center gap-2">
                    <span className="text-blue-600">DFD</span> Generator
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={onToggleAutoLayout}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors ${isAutoLayout
                            ? 'bg-green-100 text-green-700 border-green-200 hover:bg-green-200'
                            : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200'
                            }`}
                    >
                        {isAutoLayout ? 'Auto Layout: ON' : 'Auto Layout: OFF'}
                    </button>
                    <div className="h-6 w-px bg-gray-200 mx-1"></div>
                    <button
                        onClick={onExportPng}
                        className="px-4 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
                    >
                        Export PNG
                    </button>
                    <button
                        onClick={onExportPdf}
                        className="px-4 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
                    >
                        Export PDF
                    </button>
                </div>
            </header>
            <div className="flex-1 flex overflow-hidden relative">
                <div style={{ width: leftWidth }} className="flex-shrink-0 h-full overflow-hidden flex flex-col">
                    {left}
                </div>
                <div
                    className="w-1 bg-gray-200 hover:bg-blue-400 cursor-col-resize active:bg-blue-600 transition-colors z-20 flex items-center justify-center group"
                    onMouseDown={() => {
                        isDragging.current = true;
                        document.body.style.cursor = 'col-resize';
                        document.body.style.userSelect = 'none';
                    }}
                >
                    <div className="w-1 h-8 bg-gray-400 rounded-full group-hover:bg-white/50 absolute" />
                </div>
                <div className="flex-1 h-full overflow-hidden bg-slate-50 relative">
                    {right}
                </div>
            </div>
        </div>
    );
}
