const onDragStart = (
  event: React.DragEvent<HTMLDivElement>,
  nodeType: string
) => {
  event.dataTransfer.setData("application/reactflow", nodeType);
  event.dataTransfer.effectAllowed = "move";
};

const itemStyle = (bg: string) => ({
  padding: "14px 12px",
  marginBottom: "10px",
  background: bg,
  borderRadius: "8px",
  cursor: "grab",
  textAlign: "center" as const,
  color: "#333",
  fontWeight: 500,
});

export default function Sidebar() {
  return (
    <aside
      style={{
        width: 180,
        padding: 12,
        borderRight: "1px solid #2a2f45",
        background: "#0b1020",
      }}
    >
      <div
        onDragStart={(e) => onDragStart(e, "start")}
        draggable
        style={itemStyle("#a5d6a7")}
      >
        Start Node
      </div>

      <div
        onDragStart={(e) => onDragStart(e, "task")}
        draggable
        style={itemStyle("#90caf9")}
      >
        Task Node
      </div>

      <div
        onDragStart={(e) => onDragStart(e, "approval")}
        draggable
        style={itemStyle("#ffcc80")}
      >
        Approval Node
      </div>
<div
  onDragStart={(e) => onDragStart(e, "automated")}
  draggable
  style={itemStyle("#ce93d8")}
>
  Automated Node
</div>
      <div
        onDragStart={(e) => onDragStart(e, "end")}
        draggable
        style={itemStyle("#ef9a9a")}
      >
        End Node
      </div>
    </aside>
  );
}