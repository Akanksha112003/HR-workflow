import { useEffect, useState } from "react";
import { getAutomations } from "./mockApi";

type NodeFormProps = {
  node: any;
  updateNode: (updatedNode: any) => void;
};

export default function NodeForm({ node, updateNode }: NodeFormProps) {
  const [automations, setAutomations] = useState<any[]>([]);

  useEffect(() => {
    getAutomations().then(setAutomations);
  }, []);

  if (!node) {
    return <div style={{ padding: 16 }}>Select a node</div>;
  }

  const handleChange = (key: string, value: any) => {
    updateNode({
      ...node,
      data: {
        ...node.data,
        [key]: value,
      },
    });
  };

  const inputStyle = {
    width: "100%",
    padding: "8px 10px",
    marginBottom: 10,
    borderRadius: 6,
    border: "1px solid #555",
    background: "#11182c",
    color: "#fff",
    outline: "none",
    boxSizing: "border-box" as const,
  };

  const selectedAutomation = automations.find(
    (a) => a.id === node.data?.actionId
  );

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ marginTop: 0, marginBottom: 16 }}>Edit Node</h2>

      <input
        placeholder="Node Label"
        value={node.data?.label || ""}
        onChange={(e) => handleChange("label", e.target.value)}
        style={inputStyle}
      />

      {node.data?.type === "start" && (
  <>
    <input
      placeholder="Start Title"
      value={node.data?.startTitle || ""}
      onChange={(e) => handleChange("startTitle", e.target.value)}
      style={inputStyle}
    />

    <input
      placeholder="Metadata Key"
      value={node.data?.metadataKey || ""}
      onChange={(e) => handleChange("metadataKey", e.target.value)}
      style={inputStyle}
    />

    <input
      placeholder="Metadata Value"
      value={node.data?.metadataValue || ""}
      onChange={(e) => handleChange("metadataValue", e.target.value)}
      style={inputStyle}
    />
  </>
)}

{node.data?.type === "task" && (
  <>
    <input
      placeholder="Title"
      value={node.data?.title || ""}
      onChange={(e) => handleChange("title", e.target.value)}
      style={inputStyle}
    />
    <input
      placeholder="Description"
      value={node.data?.description || ""}
      onChange={(e) => handleChange("description", e.target.value)}
      style={inputStyle}
    />
    <input
      placeholder="Assignee"
      value={node.data?.assignee || ""}
      onChange={(e) => handleChange("assignee", e.target.value)}
      style={inputStyle}
    />
    <input
      type="date"
      value={node.data?.dueDate || ""}
      onChange={(e) => handleChange("dueDate", e.target.value)}
      style={inputStyle}
    />

    <input
      placeholder="Custom Field Key"
      value={node.data?.customFieldKey || ""}
      onChange={(e) => handleChange("customFieldKey", e.target.value)}
      style={inputStyle}
    />
    <input
      placeholder="Custom Field Value"
      value={node.data?.customFieldValue || ""}
      onChange={(e) => handleChange("customFieldValue", e.target.value)}
      style={inputStyle}
    />
  </>
)}

      {node.data?.type === "approval" && (
        <>
          <input
            placeholder="Approver Role"
            value={node.data?.approverRole || ""}
            onChange={(e) => handleChange("approverRole", e.target.value)}
            style={inputStyle}
          />
          <input
            type="number"
            placeholder="Auto Approve Threshold"
            value={node.data?.threshold || ""}
            onChange={(e) => handleChange("threshold", e.target.value)}
            style={inputStyle}
          />
          <input
            placeholder="Yes Label"
            value={node.data?.yes || ""}
            onChange={(e) => handleChange("yes", e.target.value)}
            style={inputStyle}
          />
          <input
            placeholder="No Label"
            value={node.data?.no || ""}
            onChange={(e) => handleChange("no", e.target.value)}
            style={inputStyle}
          />
        </>
      )}

      {node.data?.type === "automated" && (
        <>
          <select
            value={node.data?.actionId || ""}
            onChange={(e) => {
              const selected = automations.find((a) => a.id === e.target.value);

              updateNode({
                ...node,
                data: {
                  ...node.data,
                  actionId: selected?.id || "",
                  actionLabel: selected?.label || "",
                  params: {},
                },
              });
            }}
            style={inputStyle}
          >
            <option value="">Select Action</option>
            {automations.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>

          {(selectedAutomation?.params || []).map((param: string) => (
            <input
              key={param}
              placeholder={param}
              value={node.data?.params?.[param] || ""}
              onChange={(e) =>
                updateNode({
                  ...node,
                  data: {
                    ...node.data,
                    params: {
                      ...(node.data?.params || {}),
                      [param]: e.target.value,
                    },
                  },
                })
              }
              style={inputStyle}
            />
          ))}
        </>
      )}

      {node.data?.type === "end" && (
        <>
          <input
            placeholder="End Message"
            value={node.data?.endMessage || ""}
            onChange={(e) => handleChange("endMessage", e.target.value)}
            style={inputStyle}
          />
          <label style={{ display: "block", marginTop: 6 }}>
            <input
              type="checkbox"
              checked={node.data?.summary || false}
              onChange={(e) => handleChange("summary", e.target.checked)}
              style={{ marginRight: 8 }}
            />
            Summary Flag
          </label>
        </>
      )}
    </div>
  );
}