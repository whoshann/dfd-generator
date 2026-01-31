import dagre from 'dagre';
import type { Node, Edge } from 'reactflow';
import { Position } from 'reactflow';



export const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = 'LR') => {
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));

    const isHorizontal = direction === 'LR';
    dagreGraph.setGraph({
        rankdir: direction,
        nodesep: 150, // Much larger spacing for orthogonal lines
        ranksep: 200  // Much larger spacing for orthogonal lines
    });

    nodes.forEach((node) => {
        // Approx dimensions based on new styles
        const width = node.type === 'process' ? 128 : 160;
        const height = node.type === 'process' ? 128 : 80;
        dagreGraph.setNode(node.id, { width, height });
    });

    edges.forEach((edge) => {
        dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);

    const layoutedNodes = nodes.map((node) => {
        const nodeWithPosition = dagreGraph.node(node.id);

        // Set handle positions based on direction
        node.targetPosition = isHorizontal ? Position.Left : Position.Top;
        node.sourcePosition = isHorizontal ? Position.Right : Position.Bottom;

        // Use specific dimensions for centering
        // Must match what we set in dagreGraph.setNode
        const width = node.type === 'process' ? 128 : 160;
        const height = node.type === 'process' ? 128 : 80;

        // Shift dagre center point to top-left anchor
        node.position = {
            x: nodeWithPosition.x - width / 2,
            y: nodeWithPosition.y - height / 2,
        };

        return node;
    });

    return { nodes: layoutedNodes, edges };
};
