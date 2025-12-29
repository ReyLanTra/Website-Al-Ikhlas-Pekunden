const API = "http://localhost:5000/api";

function apiFetch(endpoint, method="GET", body=null) {
  return fetch(API + endpoint, {
    method,
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + localStorage.getItem("token")
    },
    body: body ? JSON.stringify(body) : null
  }).then(res => res.json());
}