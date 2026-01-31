import type { Edge, Node } from 'reactflow';
import { MarkerType } from 'reactflow';

export type DfdNodeType = 'entity' | 'process' | 'datastore';

export interface ParseResult {
    nodes: Node[];
    edges: Edge[];
    errors: string[];
}

export const parseMermaidCode = (code: string): ParseResult => {
    const nodes: Node[] = [];
    const edges: Edge[] = [];
    const errors: string[] = [];
    const nodeMap = new Map<string, Node>();

    const lines = code.split('\n');

    lines.forEach((line, index) => {
        const trimmedLine = line.trim();
        if (!trimmedLine || trimmedLine.startsWith('graph') || trimmedLine.startsWith('flowchart') || trimmedLine.startsWith('%%')) {
            return;
        }

        let matched = false;

        // Parse Nodes
        // Entity: id[Label]
        const entityMatch = trimmedLine.match(/^([a-zA-Z0-9_]+)\[(.+?)\]$/);
        // Process: id((Label))
        const processMatch = trimmedLine.match(/^([a-zA-Z0-9_]+)\(\((.+?)\)\)$/);
        // DataStore: id[(Label)]
        const dataStoreMatch = trimmedLine.match(/^([a-zA-Z0-9_]+)\[\((.+?)\)\]$/);

        if (entityMatch) {
            const [, id, label] = entityMatch;
            addNode(id, label, 'entity');
            matched = true;
        } else if (processMatch) {
            const [, id, label] = processMatch;
            addNode(id, label, 'process');
            matched = true;
        } else if (dataStoreMatch) {
            const [, id, label] = dataStoreMatch;
            addNode(id, label, 'datastore');
            matched = true;
        } else {
            // Parse Edges
            // A --> B or A -->|Label| B
            const arrowIndex = trimmedLine.indexOf('-->');
            if (arrowIndex !== -1) {
                const part1 = trimmedLine.substring(0, arrowIndex).trim();
                const rest = trimmedLine.substring(arrowIndex + 3).trim();

                let sourceId = part1;
                let targetId = '';
                let label = '';

                if (rest.startsWith('|')) {
                    const labelEndIndex = rest.indexOf('|', 1);
                    if (labelEndIndex !== -1) {
                        label = rest.substring(1, labelEndIndex).trim();
                        targetId = rest.substring(labelEndIndex + 1).trim();
                    } else {
                        // Malformed label, assume rest is target
                        targetId = rest;
                    }
                } else {
                    targetId = rest;
                }

                if (sourceId && targetId) {
                    addEdge(sourceId, targetId, label);
                    matched = true;
                }
            }
        }

        if (!matched) {
            errors.push(`Syntax error on line ${index + 1}: "${trimmedLine}"`);
        }
    });

    function addNode(id: string, label: string, type: DfdNodeType) {
        if (nodeMap.has(id)) {
            const existing = nodeMap.get(id)!;
            existing.data.label = label;
            return;
        }
        const newNode: Node = {
            id,
            type,
            position: { x: 0, y: 0 },
            data: { label },
        };
        nodes.push(newNode);
        nodeMap.set(id, newNode);
    }

    function addEdge(source: string, target: string, label?: string) {
        if (!nodeMap.has(source)) addNode(source, source, 'entity');
        if (!nodeMap.has(target)) addNode(target, target, 'entity');

        const edgeId = `e${source}-${target}-${edges.length}`;
        edges.push({
            id: edgeId,
            source,
            target,
            label,
            type: 'smoothstep', // Orthogonal / Right-angled routing ("siku-siku")
            pathOptions: { borderRadius: 5 }, // Small radius for the 90-degree turns

            updatable: true,
            markerEnd: {
                type: MarkerType.ArrowClosed,
                color: '#000000',
            },
            animated: false, // User said "panah lurus biasa", not dashing or animated
            style: { strokeWidth: 1.5, stroke: '#000000' },
            labelStyle: { fill: '#000000', fontWeight: 500, fontSize: '11px' },
            labelBgStyle: { fill: '#ffffff', fillOpacity: 0.9, rx: 2, ry: 2 },
            labelBgPadding: [2, 1],
        });
    }

    return { nodes, edges, errors };
};
