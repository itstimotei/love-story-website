-- Create invitations table
CREATE TABLE public.invitations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_template BOOLEAN NOT NULL DEFAULT false,
  template_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create RSVP responses table
CREATE TABLE public.rsvp_responses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  attendance TEXT NOT NULL CHECK (attendance IN ('yes', 'no')),
  adults INTEGER NOT NULL DEFAULT 1,
  children INTEGER NOT NULL DEFAULT 0,
  guest_names JSONB DEFAULT '[]'::jsonb,
  phone TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvp_responses ENABLE ROW LEVEL SECURITY;

-- Invitations: public can read
CREATE POLICY "Anyone can read invitations" ON public.invitations
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert invitations" ON public.invitations
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update invitations" ON public.invitations
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete invitations" ON public.invitations
  FOR DELETE TO authenticated USING (true);

-- RSVP: anyone can submit
CREATE POLICY "Anyone can submit RSVP" ON public.rsvp_responses
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Authenticated users can read RSVP" ON public.rsvp_responses
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete RSVP" ON public.rsvp_responses
  FOR DELETE TO authenticated USING (true);

-- Indexes
CREATE INDEX idx_invitations_slug ON public.invitations(slug);
CREATE INDEX idx_rsvp_invitation_id ON public.rsvp_responses(invitation_id);

-- Updated at trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_invitations_updated_at
  BEFORE UPDATE ON public.invitations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();