import { useState, useEffect } from 'react';

interface CodeEditorProps {
    initialCode: string;
    onChange: (code: string) => void;
    errors?: string[];
}

export default function CodeEditor({ initialCode, onChange, errors }: CodeEditorProps) {
    const [value, setValue] = useState(initialCode);

    useEffect(() => {
        // If the initialCode changes from outside (not driven by our own changes), update value.
        // This is optional but good if App changes code (e.g. load example).
        // However, since we debounce, we need to be careful not to overwrite user typing.
        // For this simple app, we can ignore this or add a check.
        // Let's just stick to internal state driving defaults for now.
    }, [initialCode]);

    useEffect(() => {
        const timer = setTimeout(() => {
            onChange(value);
        }, 800);

        return () => clearTimeout(timer);
    }, [value, onChange]);

    return (
        <div className="h-full flex flex-col bg-white">
            <div className="px-4 py-3 border-b border-gray-200 font-bold text-sm text-gray-700 bg-gray-50 flex justify-between items-center">
                <span>Mermaid Input</span>
                <span className="text-xs text-gray-400">Auto-updates</span>
            </div>
            <div className="flex-1 relative overflow-hidden flex flex-col">
                <textarea
                    className="flex-1 w-full p-4 font-mono text-sm resize-none focus:outline-none text-gray-800 leading-relaxed overflow-auto"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    spellCheck={false}
                    placeholder="Enter Mermaid flowchart code here..."
                />
                {errors && errors.length > 0 && (
                    <div className="max-h-32 overflow-y-auto bg-red-50 border-t border-red-200 p-3 text-red-600 text-xs font-mono">
                        <div className="font-bold mb-1">Errors:</div>
                        {errors.map((e, i) => <div key={i}>{e}</div>)}
                    </div>
                )}
            </div>
        </div>
    );
}
