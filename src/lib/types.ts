export type Profile = {
  id: string;
  email: string;
  full_name: string;
  role: "user" | "admin";
  status: "active" | "suspended";
  created_at: string;
  updated_at: string;
};

export type InquiryStatus = "new" | "reviewing" | "contacted" | "qualified" | "closed";

export type Inquiry = {
  id: string;
  inquiry_id: string;
  full_name: string;
  work_email: string;
  company: string;
  website: string | null;
  industry: string;
  service: string;
  budget: string;
  custom_budget: string | null;
  goals: string;
  message: string | null;
  status: InquiryStatus;
  admin_notes: string | null;
  email_sent: boolean;
  created_at: string;
  updated_at: string;
};

export type Project = {
  id: string;
  title: string;
  slug: string;
  client: string | null;
  description: string;
  objective: string | null;
  platforms: string[];
  status: string;
  is_published: boolean;
  sort_order: number;
  cover_image_url: string | null;
  created_at: string;
  updated_at: string;
};

export type ProjectMedia = {
  id: string;
  project_id: string;
  type: "image" | "video";
  url: string;
  title: string | null;
  sort_order: number;
  created_at: string;
};

export type ActivityLog = {
  id: number;
  actor_id: string | null;
  actor_email: string | null;
  action: string;
  entity_type: string | null;
  entity_id: string | null;
  details: Record<string, unknown> | null;
  created_at: string;
};

export type InquiryStatusHistory = {
  id: number;
  inquiry_id: string;
  from_status: InquiryStatus | null;
  to_status: InquiryStatus;
  changed_by: string | null;
  note: string | null;
  created_at: string;
};
