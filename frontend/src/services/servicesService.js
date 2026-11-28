import { request } from "./api.js";

export function getServices() {
  return request("/api/services");
}

export function deleteService(projectId) {
  return request(`/api/services/${projectId}`, {
    method: "DELETE",
  });
}

export function createService(project) {
  return request("/api/services", {
    method: "POST",
    body: JSON.stringify(project),
  });
}

export function getServiceById(id) {
  return request(`/api/services/${id}`);
}

export function updateService(id, project) {
  return request(`/api/services/${id}`, {
    method: "PUT",
    body: JSON.stringify(project),
  });
}
