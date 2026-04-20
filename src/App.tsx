import { useCallback, useEffect, useMemo, useState } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  useEdgesState,
  useNodesState,
} from "reactflow";
import "reactflow/dist/style.css";

import Sidebar from "./Sidebar";
import NodeForm from "./NodeForm";
import WorkflowNode from "./WorkflowNode";
import ExportButton from "./ExportButton";
import { simulateWorkflow } from "./mockApi";
import SimulationPanel from "./SimulationPanel";

let id = 2;
const getId = () => `${id++}`;

function App() {
  const initialNodes = useMemo(
    () => [
      {
        id: "1",
        type: "workflow",
        position: { x: 250, y: 80 },
        data: {
          label: "Start Node",
          type: "start",
        },
      },
    ],
    []
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<any[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [logs, setLogs] = useState<{ step: number; message: string }[]>([]);

  const nodeTypes = useMemo(
    () => ({
      workflow: WorkflowNode,
    }),
    []
  );

  const selectedNode =
    nodes.find((node: any) => node.id === selectedNodeId) || null;

  const onConnect = useCallback(
    (params: any) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const updateNode = (updatedNode: any) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === updatedNode.id
          ? {
              ...n,
              ...updatedNode,
              data: {
                ...n.data,
                ...updatedNode.data,
              },
            }
          : n
      )
    );
  };

  const handleRunWorkflow = async () => {
    const hasStart = nodes.some((n) => n.data?.type === "start");
    const hasEnd = nodes.some((n) => n.data?.type === "end");
 
    if (!hasStart) {
      alert("Workflow must have a Start node");
      return;
    }

    if (!hasEnd) {
      alert("Workflow must have an End node");
      return;
    }

    if (edges.length === 0) {
      alert("Please connect the nodes before running the workflow");
      return;
    }
    // Start node must not have any incoming edge
const invalidStartIncoming = nodes.find(
  (node) =>
    node.data?.type === "start" &&
    edges.some((edge) => edge.target === node.id)
);

if (invalidStartIncoming) {
  alert(
    `Start node "${invalidStartIncoming.data?.label}" cannot have an incoming connection. It must be the first node.`
  );
  return;
}
// Detect cycles in the workflow graph
const adjacency: Record<string, string[]> = {};

nodes.forEach((node) => {
  adjacency[node.id] = [];
});

edges.forEach((edge) => {
  if (adjacency[edge.source]) {
    adjacency[edge.source].push(edge.target);
  }
});

const visited = new Set<string>();
const visiting = new Set<string>();

const hasCycle = (nodeId: string): boolean => {
  if (visiting.has(nodeId)) return true;
  if (visited.has(nodeId)) return false;

  visiting.add(nodeId);

  for (const neighbor of adjacency[nodeId]) {
    if (hasCycle(neighbor)) return true;
  }

  visiting.delete(nodeId);
  visited.add(nodeId);
  return false;
};

for (const node of nodes) {
  if (hasCycle(node.id)) {
    alert("Workflow contains a cycle. Please remove circular connections.");
    return;
  }
}
// Task node assignee required
const invalidTask = nodes.find((node) => {
  const data = node.data as any;
  return (
    data?.type === "task" &&
    (!data?.assignee || data.assignee.trim() === "")
  );
});

if (invalidTask) {
  alert(`Task node "${(invalidTask.data as any)?.label}" is missing assignee.`);
  return;
}

// Approval node approver role required
const invalidApproval = nodes.find((node) => {
  const data = node.data as any;
  return (
    data?.type === "approval" &&
    (!data?.approverRole || data.approverRole.trim() === "")
  );
});

if (invalidApproval) {
  alert(
    `Approval node "${(invalidApproval.data as any)?.label}" is missing approver role.`
  );
  return;
}

// Automated node action required
const invalidAutomated = nodes.find((node) => {
  const data = node.data as any;
  return (
    data?.type === "automated" &&
    (!data?.actionId || data.actionId.trim() === "")
  );
});

if (invalidAutomated) {
  alert(
    `Automated node "${(invalidAutomated.data as any)?.label}" is missing action selection.`
  );
  return;
}
    const result = await simulateWorkflow({ nodes, edges });
    setLogs(result);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Delete" && event.key !== "Backspace") return;

      const selectedNodeExists = nodes.some((node: any) => node.selected);
      const selectedEdgeExists = edges.some((edge: any) => edge.selected);

      if (!selectedNodeExists && !selectedEdgeExists) return;

      const deletedNodeIds = new Set(
        nodes.filter((node: any) => node.selected).map((node: any) => node.id)
      );

      setNodes((nds) => nds.filter((node: any) => !node.selected));
      setEdges((eds) =>
        eds.filter(
          (edge: any) =>
            !edge.selected &&
            !deletedNodeIds.has(edge.source) &&
            !deletedNodeIds.has(edge.target)
        )
      );

      if (selectedNodeId && deletedNodeIds.has(selectedNodeId)) {
        setSelectedNodeId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nodes, edges, selectedNodeId, setNodes, setEdges]);

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      const type = event.dataTransfer.getData("application/reactflow");
      if (!type) return;

      const bounds = event.currentTarget.getBoundingClientRect();

      const position = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      };

      const newNode = {
        id: getId(),
        type: "workflow",
        position,
        data: {
          label: `${type} node`,
          type,
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <div style={{ display: "flex", height: "100vh", background: "#0b1020" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onSelectionChange={({ nodes }) => {
            setSelectedNodeId(nodes[0]?.id || null);
          }}
          fitView
        >
          <Controls />
          <Background />

          <div
            style={{
              position: "absolute",
              bottom: 20,
              right: 20,
              zIndex: 10,
            }}
          >
            <button
              onClick={handleRunWorkflow}
              style={{
                padding: "10px 16px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background: "#4f46e5",
                color: "white",
                fontWeight: 600,
              }}
            >
              Run Workflow
            </button>
          </div>

          <SimulationPanel logs={logs} />
          <ExportButton nodes={nodes} edges={edges} />
        </ReactFlow>
      </div>

      <div
        style={{
          width: 320,
          borderLeft: "1px solid #2a2f45",
          background: "#0b1020",
          color: "#dbe4ff",
        }}
      >
        <NodeForm node={selectedNode} updateNode={updateNode} />
      </div>
    </div>
  );
}

export default App;