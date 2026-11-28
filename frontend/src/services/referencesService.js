import { request } from "./api.js";

export function getReferences() {
  return request("/api/references");
}

export function deleteReference(referenceId) {
  return request(`/api/references/${referenceId}`, {
    method: "DELETE",
  });
}

export function createReference(reference) {
  return request("/api/references", {
    method: "POST",
    body: JSON.stringify(reference),
  });
}

export function getReferenceById(id) {
  return request(`/api/references/${id}`);
}

export function updateReference(id, reference) {
  return request(`/api/references/${id}`, {
    method: "PUT",
    body: JSON.stringify(reference),
  });
}
