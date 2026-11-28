import { request } from "./api.js";

export function getProjects() {
  return request("/api/projects");
}

export function deleteProject(projectId) {
  return request(`/api/projects/${projectId}`, {
    method: "DELETE"
  });
}

export function createProject(project) {
  return request("/api/projects", {
    method: "POST",
    body: JSON.stringify(project)
  });
}
