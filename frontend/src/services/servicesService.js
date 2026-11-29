import { request } from "./api.js";

export function getServices() {
  return request("/api/services");
}

export function deleteService(serviceId) {
  return request(`/api/services/${serviceId}`, {
    method: "DELETE",
  });
}

export function createService(service) {
  return request("/api/services", {
    method: "POST",
    body: JSON.stringify(service),
  });
}

export function getServiceById(id) {
  return request(`/api/services/${id}`);
}

export function updateService(id, service) {
  return request(`/api/services/${id}`, {
    method: "PUT",
    body: JSON.stringify(service),
  });
}
