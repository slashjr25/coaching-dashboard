import { UserRole } from "./auth";

export const ROLE_LABEL: Record<UserRole, string> = {
  [UserRole.COACH]: "Coach",
  [UserRole.MASTER_COACH]: "Master Coach",
  [UserRole.SUPER_COACH]: "Super Coach",
};
