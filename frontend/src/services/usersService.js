import { request } from "./api.js";

export function getUsers() {
  return request("/api/users");
}

export function deleteUser(userId) {
  return request(`/api/users/${userId}`, {
    method: "DELETE",
  });
}

export function createUser(user) {
  return request("/api/users", {
    method: "POST",
    body: JSON.stringify(user),
  });
}

export function getUserById(id) {
  return request(`/api/users/${id}`);
}

export function updateUser(id, user) {
  return request(`/api/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(user),
  });
}
