// Idempotent schema. Applied lazily on first request and by `npm run migrate`.
export const SCHEMA_VERSION = 1;

export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS schools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  short_name text,
  is_principal boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS settings (
  school_id uuid NOT NULL REFERENCES schools(id),
  key text NOT NULL,
  value jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (school_id, key)
);

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  email text NOT NULL,
  password_hash text NOT NULL,
  role text NOT NULL,
  status text NOT NULL DEFAULT 'active',
  first_name text NOT NULL DEFAULT '',
  last_name text NOT NULL DEFAULT '',
  phone text,
  photo_file uuid,
  mfa_secret text,
  mfa_enabled boolean NOT NULL DEFAULT false,
  recovery_codes jsonb,
  must_change_password boolean NOT NULL DEFAULT false,
  failed_logins int NOT NULL DEFAULT 0,
  locked_until timestamptz,
  last_login timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS users_email_uq ON users (lower(email));
CREATE INDEX IF NOT EXISTS users_role_idx ON users (school_id, role);

CREATE TABLE IF NOT EXISTS user_roles (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role text NOT NULL,
  PRIMARY KEY (user_id, role)
);

CREATE TABLE IF NOT EXISTS role_permissions (
  school_id uuid NOT NULL REFERENCES schools(id),
  role text NOT NULL,
  permissions jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (school_id, role)
);

CREATE TABLE IF NOT EXISTS sessions (
  id text PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mfa_passed boolean NOT NULL DEFAULT true,
  ip text,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user_idx ON sessions (user_id);

CREATE TABLE IF NOT EXISTS rate_limits (
  key text PRIMARY KEY,
  count int NOT NULL,
  window_start timestamptz NOT NULL
);

CREATE TABLE IF NOT EXISTS reset_tokens (
  token_hash text PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  created_by uuid
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id bigserial PRIMARY KEY,
  school_id uuid,
  category text NOT NULL DEFAULT 'audit',
  actor_id uuid,
  actor_label text,
  action text NOT NULL,
  entity text,
  entity_id text,
  meta jsonb,
  ip text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS audit_created_idx ON audit_logs (school_id, created_at DESC);
CREATE OR REPLACE FUNCTION audit_immutable() RETURNS trigger AS $$
BEGIN RAISE EXCEPTION 'audit_logs is append-only'; END; $$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS audit_no_change ON audit_logs;
CREATE TRIGGER audit_no_change BEFORE UPDATE OR DELETE ON audit_logs FOR EACH ROW EXECUTE FUNCTION audit_immutable();

CREATE TABLE IF NOT EXISTS academic_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  name text NOT NULL,
  is_current boolean NOT NULL DEFAULT false,
  UNIQUE (school_id, name)
);
CREATE TABLE IF NOT EXISTS terms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  session_id uuid NOT NULL REFERENCES academic_sessions(id),
  name text NOT NULL,
  starts_on date,
  ends_on date,
  is_current boolean NOT NULL DEFAULT false,
  UNIQUE (session_id, name)
);
CREATE TABLE IF NOT EXISTS calendar_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  term_id uuid REFERENCES terms(id),
  kind text NOT NULL,
  title text NOT NULL,
  starts_on date NOT NULL,
  ends_on date,
  audience text NOT NULL DEFAULT 'all'
);

CREATE TABLE IF NOT EXISTS sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  name text NOT NULL,
  sort int NOT NULL DEFAULT 0,
  UNIQUE (school_id, name)
);
CREATE TABLE IF NOT EXISTS departments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  name text NOT NULL,
  head_id uuid,
  archived boolean NOT NULL DEFAULT false,
  UNIQUE (school_id, name)
);
CREATE TABLE IF NOT EXISTS classes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  section_id uuid REFERENCES sections(id),
  level int NOT NULL,
  name text NOT NULL,
  arm text NOT NULL DEFAULT '',
  department_id uuid REFERENCES departments(id),
  class_teacher_id uuid REFERENCES users(id),
  archived boolean NOT NULL DEFAULT false,
  UNIQUE (school_id, name, arm, department_id)
);
CREATE TABLE IF NOT EXISTS subjects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  name text NOT NULL,
  code text,
  department_id uuid REFERENCES departments(id),
  archived boolean NOT NULL DEFAULT false,
  UNIQUE (school_id, name)
);
CREATE TABLE IF NOT EXISTS class_subjects (
  class_id uuid NOT NULL REFERENCES classes(id),
  subject_id uuid NOT NULL REFERENCES subjects(id),
  teacher_id uuid REFERENCES users(id),
  PRIMARY KEY (class_id, subject_id)
);
CREATE TABLE IF NOT EXISTS teacher_transfers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  teacher_id uuid NOT NULL REFERENCES users(id),
  kind text NOT NULL,
  from_class_id uuid REFERENCES classes(id),
  to_class_id uuid REFERENCES classes(id),
  subject_id uuid REFERENCES subjects(id),
  by_user uuid,
  remarks text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS staff_profiles (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  school_id uuid NOT NULL REFERENCES schools(id),
  employee_id text,
  position text,
  department_id uuid REFERENCES departments(id),
  qualification text,
  certification text,
  years_experience int NOT NULL DEFAULT 0,
  employment_date date,
  specialization text,
  bio text,
  subjects_text text,
  is_senior boolean NOT NULL DEFAULT false,
  public boolean NOT NULL DEFAULT true,
  employment_status text NOT NULL DEFAULT 'active',
  sort int NOT NULL DEFAULT 100
);

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  user_id uuid UNIQUE REFERENCES users(id),
  admission_no text NOT NULL,
  first_name text NOT NULL,
  middle_name text,
  last_name text NOT NULL,
  dob date,
  gender text,
  class_id uuid REFERENCES classes(id),
  department_id uuid REFERENCES departments(id),
  address text, state text, country text,
  guardian_name text, guardian_phone text, guardian_email text, emergency_contact text,
  previous_school text,
  admission_year int,
  status text NOT NULL DEFAULT 'enrolled',
  code_hash text UNIQUE,
  code_enc text,
  code_status text NOT NULL DEFAULT 'active',
  code_activated_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (school_id, admission_no)
);
CREATE INDEX IF NOT EXISTS students_class_idx ON students (class_id);

CREATE TABLE IF NOT EXISTS parent_profiles (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  address text,
  relationship text,
  emergency_contact text
);
CREATE TABLE IF NOT EXISTS parent_links (
  parent_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  relationship text,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (parent_id, student_id)
);

CREATE TABLE IF NOT EXISTS student_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  student_id uuid NOT NULL REFERENCES students(id),
  action text NOT NULL,
  from_class_id uuid REFERENCES classes(id),
  to_class_id uuid REFERENCES classes(id),
  from_department_id uuid,
  to_department_id uuid,
  session_id uuid REFERENCES academic_sessions(id),
  term_id uuid REFERENCES terms(id),
  by_user uuid,
  remarks text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  name text NOT NULL,
  mime text NOT NULL,
  size int NOT NULL,
  public boolean NOT NULL DEFAULT false,
  data bytea NOT NULL,
  uploaded_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS content_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  kind text NOT NULL,
  title text NOT NULL,
  body text NOT NULL DEFAULT '',
  data jsonb NOT NULL DEFAULT '{}',
  audience text NOT NULL DEFAULT 'public',
  published boolean NOT NULL DEFAULT true,
  sort int NOT NULL DEFAULT 100,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS content_kind_idx ON content_items (school_id, kind, published);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  name text NOT NULL, email text NOT NULL, phone text, subject text NOT NULL, message text NOT NULL,
  category text NOT NULL DEFAULT 'General',
  status text NOT NULL DEFAULT 'new',
  reply text,
  email_status text,
  whatsapp_status text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lesson_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  teacher_id uuid NOT NULL REFERENCES users(id),
  class_id uuid REFERENCES classes(id),
  subject_id uuid REFERENCES subjects(id),
  term_id uuid REFERENCES terms(id),
  week int, lesson_date date,
  topic text NOT NULL, subtopic text,
  body jsonb NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'draft',
  reviewer_id uuid, review_comment text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  title text NOT NULL, description text,
  subject_id uuid REFERENCES subjects(id),
  class_id uuid REFERENCES classes(id),
  department_id uuid REFERENCES departments(id),
  term_id uuid REFERENCES terms(id),
  lesson_id uuid REFERENCES lesson_notes(id),
  topic text, subtopic text,
  kind text NOT NULL,
  url text, file_id uuid REFERENCES files(id),
  platform text, duration text,
  recommended boolean NOT NULL DEFAULT false,
  published boolean NOT NULL DEFAULT false,
  uploaded_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  subject_id uuid REFERENCES subjects(id),
  class_id uuid REFERENCES classes(id),
  department_id uuid REFERENCES departments(id),
  term_id uuid REFERENCES terms(id),
  topic text, subtopic text,
  text text NOT NULL,
  options jsonb NOT NULL,
  correct text NOT NULL,
  explanation text,
  difficulty text NOT NULL DEFAULT 'medium',
  marks numeric NOT NULL DEFAULT 1,
  source text, copyright text NOT NULL DEFAULT 'original',
  exam_category text,
  author_id uuid,
  status text NOT NULL DEFAULT 'PENDING_REVIEW',
  reviewed_by uuid,
  import_id uuid,
  version int NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS questions_filter_idx ON questions (school_id, status, subject_id, class_id);

CREATE TABLE IF NOT EXISTS question_imports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  filename text, accepted int, rejected int, by_user uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  kind text NOT NULL,
  title text NOT NULL,
  subject_id uuid REFERENCES subjects(id),
  class_id uuid REFERENCES classes(id),
  term_id uuid REFERENCES terms(id),
  topic text, instructions text,
  start_at timestamptz, due_at timestamptz,
  duration_min int NOT NULL DEFAULT 30,
  attempt_limit int NOT NULL DEFAULT 1,
  pass_mark int NOT NULL DEFAULT 40,
  draw_count int,
  randomize boolean NOT NULL DEFAULT true,
  status text NOT NULL DEFAULT 'draft',
  release_mode text NOT NULL DEFAULT 'immediate',
  released boolean NOT NULL DEFAULT false,
  mock_category text, mock_type text,
  created_by uuid,
  version int NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS assessment_questions (
  assessment_id uuid NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  question_id uuid NOT NULL REFERENCES questions(id),
  marks numeric NOT NULL DEFAULT 1,
  PRIMARY KEY (assessment_id, question_id)
);
CREATE TABLE IF NOT EXISTS attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id uuid NOT NULL REFERENCES assessments(id),
  student_id uuid NOT NULL REFERENCES students(id),
  started_at timestamptz NOT NULL DEFAULT now(),
  deadline_at timestamptz NOT NULL,
  submitted_at timestamptz,
  status text NOT NULL DEFAULT 'in_progress',
  plan jsonb NOT NULL,
  answers jsonb NOT NULL DEFAULT '{}',
  flags jsonb NOT NULL DEFAULT '[]',
  score numeric,
  max_score numeric,
  assessment_version int NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS attempts_student_idx ON attempts (student_id, assessment_id);

CREATE TABLE IF NOT EXISTS results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  student_id uuid NOT NULL REFERENCES students(id),
  term_id uuid NOT NULL REFERENCES terms(id),
  subject_id uuid NOT NULL REFERENCES subjects(id),
  class_id uuid REFERENCES classes(id),
  assignment numeric, ca numeric, exam numeric,
  total numeric NOT NULL DEFAULT 0,
  grade text, remark text, teacher_remark text,
  released boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (student_id, term_id, subject_id)
);
CREATE TABLE IF NOT EXISTS report_remarks (
  student_id uuid NOT NULL REFERENCES students(id),
  term_id uuid NOT NULL REFERENCES terms(id),
  class_teacher text, hod text, principal text, conduct text,
  PRIMARY KEY (student_id, term_id)
);
CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  student_id uuid NOT NULL REFERENCES students(id),
  number text UNIQUE NOT NULL,
  title text NOT NULL,
  exam_label text, score numeric, grade text,
  issued_on date NOT NULL DEFAULT current_date,
  issued_by uuid,
  revoked boolean NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS timetable_slots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  class_id uuid NOT NULL REFERENCES classes(id),
  subject_id uuid REFERENCES subjects(id),
  teacher_id uuid REFERENCES users(id),
  day int NOT NULL,
  period int NOT NULL,
  room text,
  published boolean NOT NULL DEFAULT false,
  UNIQUE (class_id, day, period)
);
CREATE INDEX IF NOT EXISTS tt_teacher_idx ON timetable_slots (teacher_id, day, period);

CREATE TABLE IF NOT EXISTS attendance (
  school_id uuid NOT NULL REFERENCES schools(id),
  day date NOT NULL,
  kind text NOT NULL,
  subject_ref uuid NOT NULL,
  status text NOT NULL,
  marked_by uuid,
  PRIMARY KEY (day, kind, subject_ref)
);

CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL,
  body text,
  link text,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS notif_user_idx ON notifications (user_id, read, created_at DESC);

ALTER TABLE staff_profiles ADD COLUMN IF NOT EXISTS category text;
ALTER TABLE staff_profiles ADD COLUMN IF NOT EXISTS section text;
ALTER TABLE staff_profiles ADD COLUMN IF NOT EXISTS branch_id uuid;
CREATE TABLE IF NOT EXISTS branches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  name text NOT NULL,
  address text,
  lat double precision,
  lng double precision,
  radius_m int NOT NULL DEFAULT 150,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (school_id, name)
);
CREATE TABLE IF NOT EXISTS clock_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  user_id uuid NOT NULL REFERENCES users(id),
  branch_id uuid REFERENCES branches(id),
  day date NOT NULL,
  clock_in timestamptz,
  clock_out timestamptz,
  in_lat double precision, in_lng double precision, in_dist_m int,
  out_lat double precision, out_lng double precision, out_dist_m int,
  late_minutes int NOT NULL DEFAULT 0,
  UNIQUE (user_id, day)
);
CREATE TABLE IF NOT EXISTS fines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  user_id uuid NOT NULL REFERENCES users(id),
  day date NOT NULL,
  reason text NOT NULL,
  amount numeric NOT NULL,
  status text NOT NULL DEFAULT 'applied',
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, day, reason)
);
CREATE TABLE IF NOT EXISTS salary_profiles (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  school_id uuid NOT NULL REFERENCES schools(id),
  gross_monthly numeric NOT NULL DEFAULT 0,
  allowances numeric NOT NULL DEFAULT 0,
  bank_name text,
  account_enc text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS payroll_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  period text NOT NULL,
  status text NOT NULL DEFAULT 'draft',
  created_by uuid, approved_by uuid, paid_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  approved_at timestamptz, paid_at timestamptz,
  UNIQUE (school_id, period)
);
CREATE TABLE IF NOT EXISTS payslips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  run_id uuid NOT NULL REFERENCES payroll_runs(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id),
  gross numeric NOT NULL, allowances numeric NOT NULL DEFAULT 0,
  pension numeric NOT NULL DEFAULT 0, tax numeric NOT NULL DEFAULT 0,
  fines numeric NOT NULL DEFAULT 0, advances numeric NOT NULL DEFAULT 0,
  net numeric NOT NULL,
  detail jsonb NOT NULL DEFAULT '{}',
  UNIQUE (run_id, user_id)
);
CREATE TABLE IF NOT EXISTS ledger_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  code text NOT NULL, name text NOT NULL, kind text NOT NULL,
  UNIQUE (school_id, code)
);
CREATE TABLE IF NOT EXISTS ledger_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  entry_date date NOT NULL DEFAULT current_date,
  description text NOT NULL,
  debit_code text NOT NULL, credit_code text NOT NULL,
  amount numeric NOT NULL CHECK (amount > 0),
  ref text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (school_id, ref)
);
CREATE TABLE IF NOT EXISTS records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id),
  module text NOT NULL,
  title text NOT NULL,
  body text NOT NULL DEFAULT '',
  status text NOT NULL,
  data jsonb NOT NULL DEFAULT '{}',
  owner_id uuid REFERENCES users(id),
  assignee_id uuid REFERENCES users(id),
  due_on date,
  pinned boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS records_module_idx ON records (school_id, module, status, created_at DESC);
CREATE TABLE IF NOT EXISTS record_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  record_id uuid NOT NULL REFERENCES records(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id),
  kind text NOT NULL,
  body text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (record_id, user_id, kind)
);
CREATE TABLE IF NOT EXISTS record_replies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  record_id uuid NOT NULL REFERENCES records(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id),
  body text NOT NULL,
  hidden boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bible_versions (
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  code text NOT NULL,
  name text NOT NULL,
  source text NOT NULL DEFAULT 'db',
  api_bible_id text NOT NULL DEFAULT '',
  license text NOT NULL DEFAULT '',
  active boolean NOT NULL DEFAULT true,
  sort int NOT NULL DEFAULT 100,
  PRIMARY KEY (school_id, code)
);
CREATE TABLE IF NOT EXISTS bible_chapters (
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  version text NOT NULL,
  book_no int NOT NULL,
  chapter int NOT NULL,
  verses jsonb NOT NULL,
  PRIMARY KEY (school_id, version, book_no, chapter)
);
CREATE TABLE IF NOT EXISTS hymn_books (
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  code text NOT NULL,
  name text NOT NULL,
  sort int NOT NULL DEFAULT 100,
  PRIMARY KEY (school_id, code)
);
CREATE TABLE IF NOT EXISTS hymns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  book text NOT NULL,
  number int,
  title text NOT NULL,
  author text NOT NULL DEFAULT '',
  lyrics text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS hymns_book_title_idx ON hymns (school_id, book, lower(title));
CREATE INDEX IF NOT EXISTS hymns_book_num_idx ON hymns (school_id, book, number);

CREATE TABLE IF NOT EXISTS curriculum_topics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  level int NOT NULL,
  subject text NOT NULL,
  term int NOT NULL,
  week text NOT NULL DEFAULT '',
  topic text NOT NULL,
  content text NOT NULL DEFAULT '',
  teaching boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS curriculum_topics_uq ON curriculum_topics (school_id, level, lower(subject), term, week, lower(topic));
CREATE INDEX IF NOT EXISTS curriculum_topics_ix ON curriculum_topics (school_id, level, subject, term);
CREATE TABLE IF NOT EXISTS topic_lessons (
  topic_id uuid PRIMARY KEY REFERENCES curriculum_topics(id) ON DELETE CASCADE,
  body text NOT NULL,
  status text NOT NULL DEFAULT 'approved',
  author_id uuid,
  approved_by uuid,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS topic_progress (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id uuid NOT NULL REFERENCES curriculum_topics(id) ON DELETE CASCADE,
  done_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, topic_id)
);
ALTER TABLE resources ADD COLUMN IF NOT EXISTS topic_id uuid REFERENCES curriculum_topics(id) ON DELETE SET NULL;
CREATE TABLE IF NOT EXISTS holiday_programmes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  title text NOT NULL,
  level int NOT NULL,
  subject text NOT NULL DEFAULT '',
  term int,
  starts_on date NOT NULL,
  ends_on date NOT NULL,
  fee numeric NOT NULL DEFAULT 0,
  capacity int,
  active boolean NOT NULL DEFAULT true,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS holiday_sessions (
  programme_id uuid NOT NULL REFERENCES holiday_programmes(id) ON DELETE CASCADE,
  session_no int NOT NULL,
  title text NOT NULL,
  topic_id uuid REFERENCES curriculum_topics(id) ON DELETE SET NULL,
  PRIMARY KEY (programme_id, session_no)
);
CREATE TABLE IF NOT EXISTS holiday_enrolments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  programme_id uuid NOT NULL REFERENCES holiday_programmes(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  enrolled_by uuid,
  paid boolean NOT NULL DEFAULT false,
  paid_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (programme_id, student_id)
);
CREATE TABLE IF NOT EXISTS holiday_attendance (
  programme_id uuid NOT NULL REFERENCES holiday_programmes(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  session_no int NOT NULL,
  marked_by uuid,
  PRIMARY KEY (programme_id, student_id, session_no)
);
CREATE TABLE IF NOT EXISTS hr_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  code text NOT NULL,
  title text NOT NULL,
  category text NOT NULL DEFAULT 'Conduct',
  description text NOT NULL DEFAULT '',
  guidance text NOT NULL DEFAULT '',
  default_action text NOT NULL DEFAULT 'query',
  fine_amount numeric NOT NULL DEFAULT 0,
  escalate_after int NOT NULL DEFAULT 0,
  escalate_days int NOT NULL DEFAULT 90,
  escalate_to text NOT NULL DEFAULT '',
  active boolean NOT NULL DEFAULT true,
  sort int NOT NULL DEFAULT 100,
  UNIQUE (school_id, code)
);
CREATE TABLE IF NOT EXISTS hr_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  number text NOT NULL,
  user_id uuid NOT NULL REFERENCES users(id),
  rule_id uuid REFERENCES hr_rules(id) ON DELETE SET NULL,
  kind text NOT NULL,
  title text NOT NULL,
  facts text NOT NULL DEFAULT '',
  incident_on date NOT NULL DEFAULT current_date,
  status text NOT NULL DEFAULT 'open',
  response text,
  response_at timestamptz,
  decision text,
  fine_amount numeric NOT NULL DEFAULT 0,
  fine_id uuid,
  raised_by uuid,
  decided_by uuid,
  decided_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (school_id, number)
);
CREATE INDEX IF NOT EXISTS hr_cases_user_ix ON hr_cases (school_id, user_id, created_at DESC);
CREATE TABLE IF NOT EXISTS hr_courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  mandatory boolean NOT NULL DEFAULT false,
  valid_months int,
  archived boolean NOT NULL DEFAULT false,
  UNIQUE (school_id, name)
);
CREATE TABLE IF NOT EXISTS hr_training (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id uuid NOT NULL REFERENCES hr_courses(id) ON DELETE CASCADE,
  due_on date,
  status text NOT NULL DEFAULT 'assigned',
  completed_on date,
  expires_on date,
  assigned_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS hr_training_open_uq ON hr_training (user_id, course_id) WHERE status = 'assigned';
CREATE TABLE IF NOT EXISTS hr_holidays (
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  day date NOT NULL,
  name text NOT NULL,
  PRIMARY KEY (school_id, day)
);
CREATE TABLE IF NOT EXISTS crm_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  name text NOT NULL,
  kind text NOT NULL DEFAULT 'family',
  status text NOT NULL DEFAULT 'lead',
  phone text,
  email text,
  address text,
  source text,
  notes text,
  owner_id uuid REFERENCES users(id),
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS crm_accounts_name_uq ON crm_accounts (school_id, lower(name));
CREATE TABLE IF NOT EXISTS crm_contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  account_id uuid NOT NULL REFERENCES crm_accounts(id) ON DELETE CASCADE,
  name text NOT NULL,
  title text,
  phone text,
  email text,
  is_primary boolean NOT NULL DEFAULT false
);
CREATE TABLE IF NOT EXISTS crm_opportunities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  account_id uuid NOT NULL REFERENCES crm_accounts(id) ON DELETE CASCADE,
  title text NOT NULL,
  value numeric NOT NULL DEFAULT 0,
  stage text NOT NULL DEFAULT 'new',
  expected_close date,
  lost_reason text,
  owner_id uuid REFERENCES users(id),
  closed_at timestamptz,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS crm_activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  account_id uuid NOT NULL REFERENCES crm_accounts(id) ON DELETE CASCADE,
  opportunity_id uuid REFERENCES crm_opportunities(id) ON DELETE SET NULL,
  kind text NOT NULL,
  summary text NOT NULL,
  follow_up_on date,
  follow_up_done boolean NOT NULL DEFAULT false,
  by_user uuid REFERENCES users(id),
  occurred_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS period_registers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  subject_id uuid REFERENCES subjects(id) ON DELETE SET NULL,
  teacher_id uuid NOT NULL REFERENCES users(id),
  day date NOT NULL,
  period int NOT NULL,
  status text NOT NULL DEFAULT 'on_time',
  note text,
  registered_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (class_id, day, period)
);
CREATE INDEX IF NOT EXISTS period_registers_ix ON period_registers (school_id, day, teacher_id);

ALTER TABLE ledger_entries ADD COLUMN IF NOT EXISTS payee text;
ALTER TABLE ledger_entries ADD COLUMN IF NOT EXISTS method text;
ALTER TABLE ledger_entries ADD COLUMN IF NOT EXISTS receipt_file uuid REFERENCES files(id) ON DELETE SET NULL;
ALTER TABLE ledger_entries ADD COLUMN IF NOT EXISTS source text NOT NULL DEFAULT 'manual';

CREATE TABLE IF NOT EXISTS clock_notices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day date NOT NULL,
  kind text NOT NULL,
  reason text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, day)
);

ALTER TABLE fines ADD COLUMN IF NOT EXISTS waived_by uuid;
ALTER TABLE fines ADD COLUMN IF NOT EXISTS waive_reason text;
ALTER TABLE fines ADD COLUMN IF NOT EXISTS waived_at timestamptz;
ALTER TABLE clock_notices ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'pending';
ALTER TABLE clock_notices ADD COLUMN IF NOT EXISTS reviewed_by uuid;
ALTER TABLE clock_notices ADD COLUMN IF NOT EXISTS reviewed_at timestamptz;
ALTER TABLE clock_notices ADD COLUMN IF NOT EXISTS review_note text;

CREATE TABLE IF NOT EXISTS roster_shifts (
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day date NOT NULL,
  shift text NOT NULL,
  set_by uuid,
  PRIMARY KEY (user_id, day)
);

CREATE TABLE IF NOT EXISTS user_grants (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  perm text NOT NULL,
  granted_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, perm)
);
CREATE TABLE IF NOT EXISTS fee_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  name text NOT NULL,
  amount numeric NOT NULL CHECK (amount >= 0),
  level int,
  active boolean NOT NULL DEFAULT true,
  UNIQUE (school_id, name, level)
);
CREATE TABLE IF NOT EXISTS fee_invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  term_id uuid REFERENCES terms(id) ON DELETE SET NULL,
  number text NOT NULL,
  total numeric NOT NULL,
  paid numeric NOT NULL DEFAULT 0,
  lines jsonb NOT NULL DEFAULT '[]',
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (school_id, number)
);
CREATE UNIQUE INDEX IF NOT EXISTS fee_invoices_student_term_uq ON fee_invoices (student_id, term_id) WHERE term_id IS NOT NULL;
CREATE TABLE IF NOT EXISTS fee_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  invoice_id uuid NOT NULL REFERENCES fee_invoices(id) ON DELETE CASCADE,
  receipt_no text NOT NULL,
  amount numeric NOT NULL CHECK (amount > 0),
  method text NOT NULL DEFAULT 'cash',
  reference text,
  paid_on date NOT NULL DEFAULT current_date,
  received_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (school_id, receipt_no)
);
CREATE TABLE IF NOT EXISTS lib_books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  title text NOT NULL,
  author text NOT NULL DEFAULT '',
  isbn text,
  category text NOT NULL DEFAULT 'General',
  shelf text,
  copies int NOT NULL DEFAULT 1 CHECK (copies >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS lib_loans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  book_id uuid NOT NULL REFERENCES lib_books(id) ON DELETE CASCADE,
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  issued_on date NOT NULL DEFAULT current_date,
  due_on date NOT NULL,
  returned_on date,
  issued_by uuid
);
CREATE INDEX IF NOT EXISTS lib_loans_open_ix ON lib_loans (school_id, returned_on, due_on);
CREATE TABLE IF NOT EXISTS hostel_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  name text NOT NULL,
  gender text NOT NULL DEFAULT 'Mixed',
  UNIQUE (school_id, name)
);
CREATE TABLE IF NOT EXISTS hostel_rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  block_id uuid NOT NULL REFERENCES hostel_blocks(id) ON DELETE CASCADE,
  name text NOT NULL,
  beds int NOT NULL CHECK (beds >= 1),
  UNIQUE (block_id, name)
);
CREATE TABLE IF NOT EXISTS hostel_allocations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  room_id uuid NOT NULL REFERENCES hostel_rooms(id) ON DELETE CASCADE,
  from_on date NOT NULL DEFAULT current_date,
  to_on date,
  by_user uuid
);
CREATE UNIQUE INDEX IF NOT EXISTS hostel_alloc_active_uq ON hostel_allocations (student_id) WHERE to_on IS NULL;
CREATE TABLE IF NOT EXISTS sms_outbox (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  audience text NOT NULL,
  to_phone text NOT NULL,
  body text NOT NULL,
  status text NOT NULL DEFAULT 'queued',
  provider_ref text,
  error text,
  sent_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS sms_outbox_ix ON sms_outbox (school_id, created_at DESC);
ALTER TABLE students ADD COLUMN IF NOT EXISTS code_batch text;
ALTER TABLE students ADD COLUMN IF NOT EXISTS code_valid_from date;
ALTER TABLE students ADD COLUMN IF NOT EXISTS code_expires_on date;
ALTER TABLE students ADD COLUMN IF NOT EXISTS code_issued_at timestamptz;
ALTER TABLE students ADD COLUMN IF NOT EXISTS code_issued_by uuid;
ALTER TABLE students ADD COLUMN IF NOT EXISTS code_note text;
CREATE TABLE IF NOT EXISTS access_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  kind text NOT NULL,
  code_hash text NOT NULL UNIQUE,
  code_enc text NOT NULL,
  batch text,
  valid_from date,
  expires_on date,
  status text NOT NULL DEFAULT 'active',
  used_at timestamptz,
  used_by uuid,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS access_codes_ix ON access_codes (school_id, kind, created_at DESC);
CREATE TABLE IF NOT EXISTS hr_leave_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  name text NOT NULL,
  days int NOT NULL DEFAULT 0,
  paid boolean NOT NULL DEFAULT true,
  active boolean NOT NULL DEFAULT true,
  UNIQUE (school_id, name)
);
CREATE TABLE IF NOT EXISTS hr_leave (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type_id uuid NOT NULL REFERENCES hr_leave_types(id),
  from_on date NOT NULL,
  to_on date NOT NULL,
  days int NOT NULL,
  reason text,
  status text NOT NULL DEFAULT 'pending',
  decided_by uuid,
  decided_at timestamptz,
  comment text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS hr_leave_ix ON hr_leave (school_id, status, from_on);
CREATE TABLE IF NOT EXISTS hr_appraisals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  period text NOT NULL,
  scores jsonb NOT NULL DEFAULT '{}',
  overall numeric NOT NULL DEFAULT 0,
  strengths text, improvements text, goals text, staff_comment text,
  status text NOT NULL DEFAULT 'submitted',
  appraiser_id uuid,
  acknowledged_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS hr_vacancies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  title text NOT NULL,
  department text,
  kind text NOT NULL DEFAULT 'full_time',
  openings int NOT NULL DEFAULT 1,
  description text,
  closes_on date,
  status text NOT NULL DEFAULT 'open',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS hr_candidates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  vacancy_id uuid NOT NULL REFERENCES hr_vacancies(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text, phone text,
  stage text NOT NULL DEFAULT 'applied',
  rating int,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE crm_accounts ADD COLUMN IF NOT EXISTS rating text NOT NULL DEFAULT 'warm';
ALTER TABLE access_codes ADD COLUMN IF NOT EXISTS valid_days int;
ALTER TABLE users ADD COLUMN IF NOT EXISTS access_until timestamptz;
ALTER TABLE attempts ADD COLUMN IF NOT EXISTS violations int NOT NULL DEFAULT 0;
ALTER TABLE attempts ADD COLUMN IF NOT EXISTS flagged boolean NOT NULL DEFAULT false;
ALTER TABLE attempts ADD COLUMN IF NOT EXISTS end_reason text;
ALTER TABLE attempts ADD COLUMN IF NOT EXISTS client_id text;
ALTER TABLE attempts ADD COLUMN IF NOT EXISTS last_seen timestamptz;
ALTER TABLE attempts ADD COLUMN IF NOT EXISTS violation_log jsonb NOT NULL DEFAULT '[]';
ALTER TABLE assessments ADD COLUMN IF NOT EXISTS topic_id uuid;
ALTER TABLE assessments ADD COLUMN IF NOT EXISTS day int;
CREATE UNIQUE INDEX IF NOT EXISTS assessments_period_uq ON assessments (topic_id, day, kind, class_id) WHERE topic_id IS NOT NULL;
CREATE TABLE IF NOT EXISTS exam_grants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  assessment_id uuid NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  kind text NOT NULL DEFAULT 'retake',
  reason text,
  window_until timestamptz,
  used boolean NOT NULL DEFAULT false,
  granted_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS exam_grants_ix ON exam_grants (student_id, used);
CREATE TABLE IF NOT EXISTS exam_timetables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  term_id uuid REFERENCES terms(id),
  kind text NOT NULL DEFAULT 'exam',
  name text NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  status text NOT NULL DEFAULT 'draft',
  file_id uuid,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS exam_slots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  timetable_id uuid NOT NULL REFERENCES exam_timetables(id) ON DELETE CASCADE,
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  subject_id uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  day date NOT NULL,
  start_time text NOT NULL,
  duration_min int NOT NULL DEFAULT 60,
  venue text,
  assessment_id uuid REFERENCES assessments(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS exam_slots_ix ON exam_slots (timetable_id, class_id, day);
CREATE TABLE IF NOT EXISTS member_details (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  data_enc text NOT NULL,
  complete boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE lib_books ADD COLUMN IF NOT EXISTS url text;
ALTER TABLE lib_books ADD COLUMN IF NOT EXISTS level text;
ALTER TABLE lib_books ADD COLUMN IF NOT EXISTS summary text;
ALTER TABLE lib_books ADD COLUMN IF NOT EXISTS chapters jsonb;
ALTER TABLE lib_books ADD COLUMN IF NOT EXISTS file_id uuid;
ALTER TABLE lib_books ADD COLUMN IF NOT EXISTS file_kind text;
CREATE TABLE IF NOT EXISTS kh_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  topic text NOT NULL,
  title text NOT NULL,
  body text NOT NULL,
  extra text,
  audience text NOT NULL DEFAULT 'all',
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (school_id, topic, title)
);
CREATE INDEX IF NOT EXISTS kh_topic_ix ON kh_entries (school_id, topic);
CREATE TABLE IF NOT EXISTS reward_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  source text NOT NULL,
  ref text NOT NULL,
  points int NOT NULL,
  detail text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, source, ref)
);
CREATE INDEX IF NOT EXISTS reward_events_user_ix ON reward_events (user_id, created_at DESC);
CREATE TABLE IF NOT EXISTS game_rounds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  game text NOT NULL,
  level text NOT NULL,
  seed bigint NOT NULL,
  status text NOT NULL DEFAULT 'open',
  correct int, total int, points int,
  created_at timestamptz NOT NULL DEFAULT now(),
  finished_at timestamptz
);
ALTER TABLE game_rounds ADD COLUMN IF NOT EXISTS answers jsonb NOT NULL DEFAULT '[]';
CREATE INDEX IF NOT EXISTS game_rounds_user_ix ON game_rounds (user_id, created_at DESC);
CREATE TABLE IF NOT EXISTS study_print_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  code_hash text NOT NULL UNIQUE,
  hint text NOT NULL DEFAULT '',
  note text NOT NULL DEFAULT '',
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  used_at timestamptz,
  used_by uuid,
  used_item text
);
CREATE INDEX IF NOT EXISTS study_print_codes_school_ix ON study_print_codes (school_id, created_at DESC);
-- Messages module (internal chat). New tables only; nothing above is altered.
CREATE TABLE IF NOT EXISTS chat_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('group','direct')),
  key text,
  name text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  icon_file uuid,
  rule jsonb NOT NULL DEFAULT '{"kind":"manual"}',
  admins_only_post boolean NOT NULL DEFAULT false,
  archived boolean NOT NULL DEFAULT false,
  dm_key text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_message_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS chat_conv_key_uq ON chat_conversations (school_id, key) WHERE key IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS chat_conv_dm_uq ON chat_conversations (school_id, dm_key) WHERE dm_key IS NOT NULL;
CREATE TABLE IF NOT EXISTS chat_members (
  conversation_id uuid NOT NULL REFERENCES chat_conversations(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'member' CHECK (role IN ('member','admin')),
  source text NOT NULL DEFAULT 'manual' CHECK (source IN ('auto','manual')),
  removed boolean NOT NULL DEFAULT false,
  muted boolean NOT NULL DEFAULT false,
  joined_at timestamptz NOT NULL DEFAULT now(),
  last_read_at timestamptz NOT NULL DEFAULT 'epoch',
  last_delivered_at timestamptz NOT NULL DEFAULT 'epoch',
  PRIMARY KEY (conversation_id, user_id)
);
CREATE INDEX IF NOT EXISTS chat_members_user_ix ON chat_members (user_id) WHERE NOT removed;
CREATE TABLE IF NOT EXISTS chat_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  name text NOT NULL,
  mime text NOT NULL,
  kind text NOT NULL,
  size int NOT NULL CHECK (size > 0 AND size <= 2097152),
  original_size int NOT NULL,
  method text NOT NULL DEFAULT '',
  sha256 text NOT NULL,
  data bytea NOT NULL,
  duration_sec int,
  uploaded_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES chat_conversations(id) ON DELETE CASCADE,
  sender_id uuid REFERENCES users(id) ON DELETE SET NULL,
  body text NOT NULL DEFAULT '',
  kind text NOT NULL DEFAULT 'text' CHECK (kind IN ('text','file','voice','system')),
  file_id uuid REFERENCES chat_files(id) ON DELETE SET NULL,
  reply_to uuid REFERENCES chat_messages(id) ON DELETE SET NULL,
  forwarded boolean NOT NULL DEFAULT false,
  mentions uuid[] NOT NULL DEFAULT '{}',
  edited_at timestamptz,
  deleted_at timestamptz,
  deleted_by uuid,
  pinned_at timestamptz,
  pinned_by uuid,
  created_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
CREATE INDEX IF NOT EXISTS chat_messages_conv_ix ON chat_messages (conversation_id, created_at);
CREATE TABLE IF NOT EXISTS chat_reactions (
  message_id uuid NOT NULL REFERENCES chat_messages(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  emoji text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (message_id, user_id)
);
CREATE TABLE IF NOT EXISTS chat_presence (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  last_seen timestamptz NOT NULL DEFAULT now(),
  typing_in uuid,
  typing_until timestamptz
);
CREATE TABLE IF NOT EXISTS chat_moderators (
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  assigned_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (school_id, user_id)
);
CREATE TABLE IF NOT EXISTS chat_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  message_id uuid REFERENCES chat_messages(id) ON DELETE SET NULL,
  conversation_id uuid REFERENCES chat_conversations(id) ON DELETE SET NULL,
  reporter_id uuid REFERENCES users(id) ON DELETE SET NULL,
  reason text NOT NULL,
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','actioned','dismissed')),
  snapshot text NOT NULL DEFAULT '',
  handled_by uuid,
  handled_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS chat_flags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  conversation_id uuid,
  where_text text NOT NULL DEFAULT 'chat',
  category text NOT NULL,
  matched text NOT NULL DEFAULT '',
  excerpt text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS chat_flags_school_ix ON chat_flags (school_id, created_at DESC);
CREATE TABLE IF NOT EXISTS chat_restrictions (
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  until timestamptz,
  reason text NOT NULL DEFAULT '',
  by_user uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (school_id, user_id)
);
`;
