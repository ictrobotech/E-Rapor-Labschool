CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE schools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  npsn text NOT NULL UNIQUE,
  address text,
  village text,
  district text,
  city text,
  province text,
  postal_code text,
  email text,
  headmaster_name text,
  headmaster_nip text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE academic_periods (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  academic_year text NOT NULL,
  semester text NOT NULL CHECK (semester IN ('Ganjil', 'Genap')),
  is_active boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (school_id, academic_year, semester)
);

CREATE TABLE classes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_period_id uuid NOT NULL REFERENCES academic_periods(id) ON DELETE CASCADE,
  name text NOT NULL,
  phase text NOT NULL,
  homeroom_name text,
  homeroom_nip text,
  report_place_date text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (academic_period_id, name)
);

CREATE TABLE students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  nis text NOT NULL,
  nisn text NOT NULL UNIQUE,
  name text NOT NULL,
  gender text NOT NULL CHECK (gender IN ('L', 'P')),
  birth_place text,
  birth_date date,
  religion text,
  previous_school text,
  address text,
  father_name text,
  mother_name text,
  father_job text,
  mother_job text,
  parent_phone text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (class_id, nis)
);

CREATE TABLE attendance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  sick integer NOT NULL DEFAULT 0 CHECK (sick >= 0),
  permission integer NOT NULL DEFAULT 0 CHECK (permission >= 0),
  absent integer NOT NULL DEFAULT 0 CHECK (absent >= 0),
  UNIQUE (class_id, student_id)
);

CREATE TABLE subjects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  name text NOT NULL,
  short_name text NOT NULL,
  teacher_name text,
  color text,
  position integer NOT NULL DEFAULT 0,
  UNIQUE (school_id, name)
);

CREATE TABLE learning_objectives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  subject_id uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  description text NOT NULL,
  position integer NOT NULL,
  UNIQUE (class_id, subject_id, position)
);

CREATE TABLE learning_scopes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  subject_id uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  name text NOT NULL,
  position integer NOT NULL,
  UNIQUE (class_id, subject_id, position)
);

CREATE TABLE assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  subject_id uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  learning_objective_id uuid REFERENCES learning_objectives(id) ON DELETE CASCADE,
  learning_scope_id uuid REFERENCES learning_scopes(id) ON DELETE CASCADE,
  category text NOT NULL CHECK (category IN ('formatif', 'sumatif')),
  kind text CHECK (kind IN ('Tes', 'Non Tes')),
  title text NOT NULL,
  position integer NOT NULL DEFAULT 0,
  CHECK (
    (category = 'formatif' AND learning_objective_id IS NOT NULL AND learning_scope_id IS NULL AND kind IS NULL)
    OR
    (category = 'sumatif' AND learning_objective_id IS NULL AND kind IS NOT NULL)
  )
);

CREATE TABLE grades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id uuid NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  score numeric(5,2) CHECK (score BETWEEN 0 AND 100),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (assessment_id, student_id)
);

CREATE TABLE cocurricular_activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  title text NOT NULL,
  position integer NOT NULL DEFAULT 0,
  UNIQUE (school_id, title)
);

CREATE TABLE cocurricular_descriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id uuid NOT NULL REFERENCES cocurricular_activities(id) ON DELETE CASCADE,
  level text NOT NULL CHECK (level IN ('Berkembang', 'Berkembang Sesuai Harapan', 'Sangat Berkembang')),
  description text NOT NULL,
  UNIQUE (activity_id, level)
);

CREATE TABLE cocurricular_assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  activity_id uuid NOT NULL REFERENCES cocurricular_activities(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  level text CHECK (level IN ('Berkembang', 'Berkembang Sesuai Harapan', 'Sangat Berkembang')),
  narrative text,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (class_id, activity_id, student_id)
);

CREATE TABLE extracurricular_activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  name text NOT NULL,
  position integer NOT NULL DEFAULT 0,
  UNIQUE (school_id, name)
);

CREATE TABLE extracurricular_assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  activity_id uuid NOT NULL REFERENCES extracurricular_activities(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  level text CHECK (level IN ('Cukup Berkembang', 'Mulai Berkembang', 'Berkembang', 'Sangat Berkembang')),
  narrative text,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (class_id, activity_id, student_id)
);

CREATE TABLE report_infos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  bk_note text,
  decision text NOT NULL DEFAULT 'Belum ditetapkan' CHECK (decision IN ('Belum ditetapkan', 'Naik ke Kelas', 'Tinggal Kelas')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (class_id, student_id)
);

CREATE INDEX idx_students_class ON students(class_id);
CREATE INDEX idx_assessments_class_subject ON assessments(class_id, subject_id);
CREATE INDEX idx_grades_student ON grades(student_id);
CREATE INDEX idx_cocurricular_student ON cocurricular_assessments(student_id);
CREATE INDEX idx_extracurricular_student ON extracurricular_assessments(student_id);
