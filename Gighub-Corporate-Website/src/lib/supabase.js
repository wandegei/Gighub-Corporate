const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export async function submitContactEnquiry(values) {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    return { error: 'The contact form is not configured yet. Please try again later.' };
  }

  const payload = {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  };

  if (!payload.name || !payload.email || !payload.subject || !payload.message) {
    return { error: 'Please complete all required fields.' };
  }

  try {
    const response = await fetch(SUPABASE_URL + '/rest/v1/contact_submissions', {
      method: 'POST',
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: 'Bearer ' + SUPABASE_PUBLISHABLE_KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return { error: 'We could not send your message right now. Please try again shortly.' };
    }

    return { error: null };
  } catch {
    return { error: 'A network error prevented your message from being sent. Please check your connection and try again.' };
  }
}
