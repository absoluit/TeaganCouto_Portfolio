import { request } from "./api.js";

export function signInRequest(creds) {
  return request("/api/users/signin", {
    method: "POST",
    body: JSON.stringify(creds),
  });
}
