import { http } from "../../shared/api/http";
import type { SettingsDTO } from "../../shared/api/types";

export function getSettings() {
  return http<SettingsDTO>("/settings");
}

export function patchSettings(patch: Partial<SettingsDTO>) {
  return http<SettingsDTO>("/settings", { method: "PUT", json: patch });
}
