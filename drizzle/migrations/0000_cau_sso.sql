CREATE TABLE public.cau_account_links (
  cau_user_id uuid PRIMARY KEY,
  user_id uuid UNIQUE NOT NULL,
  linked_at timestamptz NOT NULL DEFAULT now(),
  linked_via text
);
GRANT SELECT ON public.cau_account_links TO authenticated;
GRANT ALL ON public.cau_account_links TO service_role;
ALTER TABLE public.cau_account_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own CAU link" ON public.cau_account_links FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE TABLE public.cau_link_tickets (
  ticket_hash text PRIMARY KEY,
  cau_user_id uuid NOT NULL,
  cau_email text NOT NULL,
  expires_at timestamptz NOT NULL,
  used_at timestamptz
);
GRANT ALL ON public.cau_link_tickets TO service_role;
ALTER TABLE public.cau_link_tickets ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.cau_sso_sessions (
  session_id uuid PRIMARY KEY,
  user_id uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX cau_sso_sessions_user_idx ON public.cau_sso_sessions(user_id);
GRANT ALL ON public.cau_sso_sessions TO service_role;
ALTER TABLE public.cau_sso_sessions ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_cau_session_allowed()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.cau_sso_sessions s
    JOIN public.cau_account_links l ON l.user_id = s.user_id
    WHERE s.user_id = auth.uid()
      AND s.session_id::text = (auth.jwt() ->> 'session_id')
  );
$$;
REVOKE ALL ON FUNCTION public.is_cau_session_allowed() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.is_cau_session_allowed() TO authenticated;

ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS onboarding_answers jsonb;