export function getPhpApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_PHP_API_URL?.trim();
  if (configured && configured.length > 0) {
    return configured.replace(/\/+$/, "");
  }
  return "/php-backend";
}

export function phpApiEndpoint(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getPhpApiBaseUrl()}${normalized}`;
}
