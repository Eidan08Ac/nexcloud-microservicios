import httpClient from "../../../shared/services/httpClient.js";

const CONTACT_ENDPOINT = "/contacts";

export async function submitContact(contactData) {
  const response = await httpClient.post(CONTACT_ENDPOINT, contactData);
  return response.data;
}

export async function listContacts({ signal } = {}) {
  const response = await httpClient.get(CONTACT_ENDPOINT, { signal });
  return response.data;
}
