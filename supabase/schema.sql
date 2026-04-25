CREATE TABLE feedback (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  case_id text UNIQUE NOT NULL,
  category text NOT NULL,
  message text,
  cleaned_message text,
  urgency text,
  grade text,
  status text DEFAULT 'Received',
  admin_notes text,
  is_toxic boolean DEFAULT false,
  is_flagged boolean DEFAULT false,
  safety_risk boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE votes (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text,
  grade text,
  ip_hash text NOT NULL,
  created_at timestamp with time zone DEFAULT now(),
  UNIQUE(ip_hash)
);

CREATE TABLE announcements (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  content text NOT NULL,
  category text,
  status text DEFAULT 'Published',
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE action_board (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  issue_id text UNIQUE,
  issue_summary text NOT NULL,
  status text DEFAULT 'Raised',
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE progress_tasks (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  status text DEFAULT 'planned',
  percentage integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT now()
);
