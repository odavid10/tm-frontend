import * as APP from "../../package.json";

const getEnvVar = (key: keyof ImportMetaEnv): string => {
  const value = import.meta.env[key];
  if (value === undefined || value === "") {
    throw new Error(
      `Config Error: La variable de entorno ${key} no está definida.`
    );
  }
  return value;
};

export const Environment = {
  API_BASE_URL: getEnvVar("VITE_API_BASE_URL"),
  APP_VERSION: APP.version,
} as const;
