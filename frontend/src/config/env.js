export const REQUIRED_ENV_VARIABLES = Object.freeze([
  "VITE_API_URL",
  "VITE_FIREBASE_API_KEY",
  "VITE_FIREBASE_AUTH_DOMAIN",
  "VITE_FIREBASE_PROJECT_ID",
  "VITE_FIREBASE_APP_ID",
]);

const runtimeConfig = globalThis.__ECORED_CONFIG__ ?? {};

const buildTimeConfig = Object.freeze({
  VITE_API_URL: import.meta.env.VITE_API_URL,
  VITE_FIREBASE_API_KEY: import.meta.env.VITE_FIREBASE_API_KEY,
  VITE_FIREBASE_AUTH_DOMAIN: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  VITE_FIREBASE_PROJECT_ID: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  VITE_FIREBASE_APP_ID: import.meta.env.VITE_FIREBASE_APP_ID,
});

function readEnvironmentValue(name) {
  return runtimeConfig[name] ?? buildTimeConfig[name];
}

const rawEnv = Object.freeze({
  VITE_API_URL: readEnvironmentValue("VITE_API_URL"),
  VITE_FIREBASE_API_KEY: readEnvironmentValue("VITE_FIREBASE_API_KEY"),
  VITE_FIREBASE_AUTH_DOMAIN: readEnvironmentValue("VITE_FIREBASE_AUTH_DOMAIN"),
  VITE_FIREBASE_PROJECT_ID: readEnvironmentValue("VITE_FIREBASE_PROJECT_ID"),
  VITE_FIREBASE_APP_ID: readEnvironmentValue("VITE_FIREBASE_APP_ID"),
});

function normalize(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function getMissingEnvironmentVariables() {
  return REQUIRED_ENV_VARIABLES.filter((name) => !normalize(rawEnv[name]));
}

export function isEnvironmentConfigured() {
  return getMissingEnvironmentVariables().length === 0;
}

export const env = Object.freeze({
  apiUrl: normalize(rawEnv.VITE_API_URL).replace(/\/+$/, ""),
  firebase: Object.freeze({
    apiKey: normalize(rawEnv.VITE_FIREBASE_API_KEY),
    authDomain: normalize(rawEnv.VITE_FIREBASE_AUTH_DOMAIN),
    projectId: normalize(rawEnv.VITE_FIREBASE_PROJECT_ID),
    appId: normalize(rawEnv.VITE_FIREBASE_APP_ID),
  }),
});
