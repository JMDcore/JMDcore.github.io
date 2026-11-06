export interface OptionalResource {
  available: boolean;
  downloadUrl?: string;
}

export function isOptionalResourceAvailable(
  resource: OptionalResource,
): resource is OptionalResource & { available: true; downloadUrl: string } {
  return resource.available && Boolean(resource.downloadUrl?.trim());
}
