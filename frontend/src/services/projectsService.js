import { request } from "./api.js";

export function getProjects() {
  return request("/api/projects");
}
