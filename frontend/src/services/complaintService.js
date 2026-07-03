import API from "./api";

export const createComplaint = async (complaintData) => {
  const response = await API.post("/complaint/create", complaintData);
  return response.data;
};

export const getComplaints = async () => {
  const response = await API.get("/complaint/all");
  return response.data;
};

export const assignComplaint = async (id, agentName) => {
  const response = await API.put(`/complaint/assign/${id}`, { agentName });
  return response.data;
};

export const updateComplaintStatus = async (id, status) => {
  const response = await API.put(`/complaint/status/${id}`, { status });
  return response.data;
};

export const getMyComplaints = async () => {
  const response = await API.get("/complaint/my-complaints");
  return response.data;
};

export const getAllComplaints = async () => {
  const response = await API.get("/complaint/all");
  return response.data;
};

export const assignComplaintToAgent = async (id, agentName) => {
  const response = await API.put(`/complaint/assign/${id}`, { agentName });
  return response.data;
};

export const getAgentAssignedComplaints = async () => {
  const response = await API.get("/complaint/agent-tasks");
  return response.data;
};