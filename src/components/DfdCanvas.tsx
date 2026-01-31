import ReactFlow, {
    Background,
    Controls,
    ConnectionMode,
    MiniMap
} from 'reactflow';
import type {
    NodeTypes,
    Edge,
    Node,
    OnNodesChange,
    OnEdgesChange
} from 'reactflow';
import 'reactflow/dist/style.css';

import EntityNode from '../nodes/EntityNode';
import ProcessNode from '../nodes/ProcessNode';
import DataStoreNode from '../nodes/DataStoreNode';

import SegmentedEdge from '../edges/SegmentedEdge';

const nodeTypes: NodeTypes = {
    entity: EntityNode,
    process: ProcessNode,
    datastore: DataStoreNode,
};

const edgeTypes = {
    segmented: SegmentedEdge,
};

interface DfdCanvasProps {
    nodes: Node[];
    edges: Edge[];
    onNodesChange: OnNodesChange;
    onEdgesChange: OnEdgesChange;
    onEdgeUpdate: (oldEdge: Edge, newConnection: any) => void;
}

export default function DfdCanvas({ nodes, edges, onNodesChange, onEdgesChange, onEdgeUpdate }: DfdCanvasProps) {
    return (
        <div className="w-full h-full bg-slate-50">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onEdgeUpdate={onEdgeUpdate}
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
                connectionMode={ConnectionMode.Loose}
                fitView
                snapToGrid={true}
                snapGrid={[15, 15]}
            >
                <Background gap={20} color="#e5e7eb" />
                <Controls />
                <MiniMap nodeColor="#e2e8f0" maskColor="#f8fafc" />
            </ReactFlow>
        </div>
    );
}
