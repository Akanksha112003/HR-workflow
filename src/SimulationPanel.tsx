type SimulationLog = {
  step: number;
  message: string;
};

type SimulationPanelProps = {
  logs: SimulationLog[];
};

export default function SimulationPanel({ logs }: SimulationPanelProps) {
  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 20,
        width: 320,
        maxHeight: 260,
        overflowY: "auto",
        background: "#11182c",
        color: "#dbe4ff",
        border: "1px solid #2a2f45",
        borderRadius: 10,
        padding: 12,
        zIndex: 20,
        boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
      }}
    >
      <h4 style={{ marginTop: 0, marginBottom: 10 }}>Simulation Logs</h4>

      {logs.length === 0 ? (
        <div style={{ opacity: 0.8 }}>No logs yet. Run the workflow.</div>
      ) : (
        logs.map((log) => (
          <div
            key={log.step}
            style={{
              padding: "8px 10px",
              marginBottom: 8,
              background: "#0b1020",
              borderRadius: 8,
              border: "1px solid #2a2f45",
            }}
          >
            <strong>Step {log.step}:</strong> {log.message}
          </div>
        ))
      )}
    </div>
  );
}