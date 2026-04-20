import { Handle, Position } from "reactflow";

export default function WorkflowNode({ data }: any) {
  const type = data?.type || "task";

  const getBackground = () => {
   
    if (type === "start") return "#a5d6a7";
    if (type === "task") return "#90caf9";
    if (type === "approval") return "#ffcc80";
    if (type === "automated") return "#ce93d8";
    if (type === "end") return "#ef9a9a";
    return "#ddd";
  };

  return (
    <div
      style={{
        padding: "10px 16px",
        borderRadius: 8,
        border: "1px solid #888",
        background: getBackground(),
        minWidth: 130,
        textAlign: "center",
        cursor: "pointer",
        color: "#111",
       fontWeight: 600,
      }}
    >
      <Handle type="target" position={Position.Top} />

      <div>{data?.label || "node"}</div>

      {type === "approval" ? (
        <>
          <Handle
            type="source"
            position={Position.Bottom}
            id="yes"
            style={{ left: "30%", background: "green" }}
          />
          <Handle
            type="source"
            position={Position.Bottom}
            id="no"
            style={{ left: "70%", background: "red" }}
          />
        </>
      ) : (
        <Handle type="source" position={Position.Bottom} />
      )}
    </div>
  );
}