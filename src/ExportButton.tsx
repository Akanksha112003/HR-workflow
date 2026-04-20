type ExportButtonProps = {
  nodes: any[];
  edges: any[];
};

export default function ExportButton({ nodes, edges }: ExportButtonProps) {
  const handleExport = () => {
    const data = JSON.stringify({ nodes, edges }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "workflow.json";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: 20,
        right: 160,
        zIndex: 10,
      }}
    >
      <button
        onClick={handleExport}
        style={{
          padding: "10px 16px",
          borderRadius: 8,
          border: "none",
          cursor: "pointer",
          background: "#059669",
          color: "white",
          fontWeight: 600,
        }}
      >
        Export JSON
      </button>
    </div>
  );
}