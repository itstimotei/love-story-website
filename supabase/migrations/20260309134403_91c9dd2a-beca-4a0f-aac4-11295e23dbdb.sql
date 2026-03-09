-- Add user_id to invitations for ownership
ALTER TABLE public.invitations ADD COLUMN user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Drop permissive policies
DROP POLICY "Authenticated users can insert invitations" ON public.invitations;
DROP POLICY "Authenticated users can update invitations" ON public.invitations;
DROP POLICY "Authenticated users can delete invitations" ON public.invitations;
DROP POLICY "Anyone can submit RSVP" ON public.rsvp_responses;
DROP POLICY "Authenticated users can delete RSVP" ON public.rsvp_responses;

-- Tighter policies for invitations
CREATE POLICY "Users can insert own invitations" ON public.invitations
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own invitations" ON public.invitations
  FOR UPDATE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own invitations" ON public.invitations
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- RSVP: anyone can submit to existing invitation
CREATE POLICY "Anyone can submit RSVP" ON public.rsvp_responses
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.invitations WHERE id = invitation_id)
  );

-- RSVP: only invitation owner can delete
CREATE POLICY "Invitation owner can delete RSVP" ON public.rsvp_responses
  FOR DELETE TO authenticated USING (
    EXISTS (SELECT 1 FROM public.invitations WHERE id = invitation_id AND user_id = auth.uid())
  );