export type WikiStatus = "available" | "installing" | "installed" | "updating" | "error";

export interface Wiki {
  id: string;
  name: string;
  description: string;
  version: string;
  icon: string;
  status: WikiStatus;
  installedAt?: string;
}
