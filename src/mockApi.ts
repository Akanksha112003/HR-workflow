export type AutomationAction = {
  id: string;
  label: string;
  params: string[];
};

export type SimulationLog = {
  step: number;
  message: string;
};

export const getAutomations = async (): Promise<AutomationAction[]> => {
  return Promise.resolve([
    {
      id: "send_email",
      label: "Send Email",
      params: ["to", "subject"],
    },
    {
      id: "generate_doc",
      label: "Generate Document",
      params: ["template", "recipient"],
    },
    {
      id: "create_ticket",
      label: "Create Ticket",
      params: ["team", "priority"],
    },
  ]);
};

export const simulateWorkflow = async (workflow: {
  nodes: any[];
  edges: any[];
}): Promise<SimulationLog[]> => {
  const logs: SimulationLog[] = workflow.nodes.map((node, index) => ({
    step: index + 1,
    message: `${node.data?.label || "Node"} executed`,
  }));

  return Promise.resolve(logs);
};