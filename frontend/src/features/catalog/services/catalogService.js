import httpClient from "../../../shared/services/httpClient.js";

const CATALOG_ENDPOINT = "/services";
const METRICS_ENDPOINT = "/metrics";

export async function listServices({ signal } = {}) {
  const response = await httpClient.get(CATALOG_ENDPOINT, { signal });
  return response.data;
}

export async function getMetrics({ signal } = {}) {
  const response = await httpClient.get(METRICS_ENDPOINT, { signal });
  return response.data;
}
