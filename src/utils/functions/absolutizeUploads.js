import { ENV } from "../constants";

// Con el almacenamiento local de Strapi las imagenes llegan como "/uploads/..."
// (relativas). La app necesita URLs absolutas, asi que se les antepone el
// servidor. Las URLs que ya son absolutas (S3, etc.) no se tocan.
export function absolutizeUploads(value) {
  if (Array.isArray(value)) return value.map(absolutizeUploads);

  if (value && typeof value === "object") {
    const result = {};
    Object.keys(value).forEach((key) => {
      const item = value[key];
      result[key] =
        key === "url" && typeof item === "string" && item.startsWith("/")
          ? `${ENV.SERVER_URL}${item}`
          : absolutizeUploads(item);
    });
    return result;
  }

  return value;
}
