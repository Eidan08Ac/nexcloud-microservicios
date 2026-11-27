import httpClient from "../../../shared/services/httpClient.js";

const CATALOG_ENDPOINT = "/services";
const METRICS_ENDPOINT = "/metrics";

export async function listServices({ signal } = {}) {
  const response = await httpClient.get(CATALOG_ENDPOINT, { signal });
  return response.data;
}

export async function createService(serviceData) {
  const response = await httpClient.post(CATALOG_ENDPOINT, serviceData);
  return response.data;
}

export async function deleteService(serviceId) {
  try {
    const response = await httpClient.delete(`${CATALOG_ENDPOINT}/${serviceId}`);
    return response.data;
  } catch (err) {
    // Si el proxy o entorno no permite DELETE directo, reintentar con el endpoint POST alternativo
    const response = await httpClient.post(`${CATALOG_ENDPOINT}/delete/${serviceId}`);
    return response.data;
  }
}

export async function getMetrics({ signal } = {}) {
  const response = await httpClient.get(METRICS_ENDPOINT, { signal });
  return response.data;
}
