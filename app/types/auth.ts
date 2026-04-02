export interface AdminUser {
  id: number;
  username: string;
  password_hash: string;
  role: "admin" | "readonly";
  created_at: string;
}

export interface Session {
  id: string;
  user_type: "admin" | "euser";
  user_id: number;
  role: string | null;
  data: string | null;
  created_at: string;
  expires_at: string;
}

export interface SessionData {
  fname?: string;
  lname?: string;
  status?: string;
  tar_number?: string;
}
