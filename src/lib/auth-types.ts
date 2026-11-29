export type Role = "member" | "researcher" | "moderator" | "editor" | "admin";

export interface SessionUser {
  id: string;
  username: string;
  role: Role;
  createdAt: string;
}

export const ROLE_WEIGHT: Record<Role, number> = {
  member: 1,
  researcher: 2,
  editor: 3,
  moderator: 4,
  admin: 5,
};

export function isAtLeast(role: Role | undefined, min: Role): boolean {
  if (!role) return false;
  return ROLE_WEIGHT[role] >= ROLE_WEIGHT[min];
}
