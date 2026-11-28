import { request } from "./api.js";

export function getProjects() {
  return request("/api/projects");
}

export function deleteProject(projectId) {
  return request(`/api/projects/${projectId}`, {
    method: "DELETE"
  });
}
