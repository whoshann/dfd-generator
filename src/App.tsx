import { useState, useEffect, useCallback } from 'react';
import { useNodesState, useEdgesState, ReactFlowProvider, updateEdge } from 'reactflow';
import type { Edge, Connection } from 'reactflow';
import Layout from './components/Layout';
import CodeEditor from './components/CodeEditor';
import DfdCanvas from './components/DfdCanvas';
import { parseMermaidCode } from './parser/mermaid-parser';
import { getLayoutedElements } from './layout/auto-layout';
import * as htmlToImage from 'html-to-image';
import jsPDF from 'jspdf';

const DEFAULT_CODE = `flowchart LR
    %% =========================
    %% External Entities (LEFT)
    %% =========================
    Guest[Guest / Customer]
    Admin[Admin / Technician]
    Xendit[Xendit Payment Gateway]

    %% =========================
    %% Processes (CENTER)
    %% =========================
    P1((1.0 Pencatatan Booking Servis))
    P2((2.0 Pelacakan Status Servis))
    P3((3.0 Pengelolaan Proses Servis))
    P4((4.0 Pengelolaan Pembayaran))
    P5((5.0 Pengelolaan Konten Landing Page))
    P6((6.0 Pengelolaan Akun Teknisi / Admin))

    %% =========================
    %% Data Stores (RIGHT)
    %% =========================
    D1[(Orders)]
    D2[(Service Reports)]
    D3[(Payments)]
    D4[(Services)]
    D5[(FAQs)]
    D6[(WhatsApp Contacts)]
    D7[(Device Types)]
    D8[(Users)]

    %% =========================
    %% Booking Service
    %% =========================
    Guest -->|Data booking servis| P1
    P1 -->|Buat data order| D1
    D1 -->|Data detail order| P1
    P1 -->|ID order servis| Guest

    %% =========================
    %% Track Order Status
    %% =========================
    Guest -->|ID order| P2
    P2 -->|Read data order| D1
    D1 -->|Data order id| P2
    P2 -->|Detail order| Guest
    P2 -->|ID order| D2
    D2 -->|Read laporan servis| P2
    P2 -->|Status servis| Guest

    %% =========================
    %% Manage Service Process
    %% =========================
    Admin -->|Data service report| P3
    P3 -->|Update detail service| D2
    D2 -->|Data service report| P3
    P3 -->|Status servis report| Admin

    %% =========================
    %% Handle Payment
    %% =========================
    Guest -->|ID Order| P4
    Admin -->|ID Order| P4

    %% OFFLINE PAYMENT
    P4 -->|Buat pembayaran offline PENDING| D3
    D3 -->|Data pembayaran| P4
    P4 -->|Status pembayaran| Guest
    P4 -->|Update status pembayaran = PAID| D3
    P4 -->|Status pembayaran| Admin

    %% ONLINE PAYMENT
    P4 -->|Request pembayaran online| Xendit
    Xendit -->|Status pembayaran Webhook| P4
    P4 -->|Update data pembayaran| D3

    %% =========================
    %% Landing Page Content Management
    %% =========================
    Admin -->|Kelola konten landing page| P5
    P5 -->|Data layanan| D4
    P5 -->|Data FAQ| D5
    P5 -->|Data WhatsApp| D6
    P5 -->|Data tipe perangkat| D7

    %% =========================
    %% User Management
    %% =========================
    Admin -->|Kelola konten landing page| P6
    P6 -->|Data teknisi| D8`;

function AppContent() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [isAutoLayout, setIsAutoLayout] = useState(true);

  // Trigger parser only when code changes
  useEffect(() => {
    const { nodes: initialNodes, edges: initialEdges, errors: parseErrors } = parseMermaidCode(code);
    setErrors(parseErrors);

    if (initialNodes.length > 0 && isAutoLayout) {
      // Only run auto-layout if we are in "auto mode" or it's a fresh parse
      // If user moved nodes (not tracked here yet), we might reset positions.
      // For now, simple re-layout on code change is standard mermaid-live behavior.
      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(initialNodes, initialEdges);
      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
    }
  }, [code, isAutoLayout, setNodes, setEdges]); // Removed setNodes/setEdges to avoid loops if identity changes? actually they are stable.

  const onEdgeUpdate = useCallback(
    (oldEdge: Edge, newConnection: Connection) => {
      setEdges((els) => updateEdge(oldEdge, newConnection, els));
    },
    [setEdges]
  );

  const handleExportPng = async () => {
    const selector = '.react-flow__viewport';
    const element = document.querySelector(selector) as HTMLElement;
    if (!element) return;

    try {
      const dataUrl = await htmlToImage.toPng(element, { backgroundColor: '#ffffff' });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'dfd-diagram.png';
      a.click();
    } catch (err) {
      console.error('Export failed', err);
    }
  };

  const handleExportPdf = async () => {
    const selector = '.react-flow__viewport';
    const element = document.querySelector(selector) as HTMLElement;
    if (!element) return;

    try {
      const dataUrl = await htmlToImage.toPng(element, { backgroundColor: '#ffffff' });
      const pdf = new jsPDF();
      const imgProps = pdf.getImageProperties(dataUrl);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('dfd-diagram.pdf');
    } catch (err) {
      console.error('PDF export failed', err);
    }
  };

  return (
    <Layout
      left={<CodeEditor initialCode={code} onChange={setCode} errors={errors} />}
      right={
        <DfdCanvas
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onEdgeUpdate={onEdgeUpdate}
        />
      }
      onExportPng={handleExportPng}
      onExportPdf={handleExportPdf}
      isAutoLayout={isAutoLayout}
      onToggleAutoLayout={() => setIsAutoLayout(!isAutoLayout)}
    />
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <AppContent />
    </ReactFlowProvider>
  );
}
