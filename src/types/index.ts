export const role = ["contributor", "maintainer"] as const;
export const type = ["bug", "feature_request"] as const;
export const status = ["open", "in_progress", "resolved"] as const;

export type Role = (typeof role)[number];

export type Type = (typeof type)[number];
export type Status = (typeof status)[number];

// user
export type User = {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: Role;
  created_at: Date;
  updated_at: Date;
};

export type RUser = Omit<
  User,
  "id" | "password_hash" | "created_at" | "updated_at"
>;

//issues
export type Issues = {
  id: number;
  reporter_id: number;
  title: string;
  description: string;
  type: Type;
  status: Status;
  created_at: Date;
  updated_at: Date;
};


export type NewIssue = Omit<Issues, "id" | "created_at" | "updated_at">;