/* global Deno */

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function respond(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (request.method !== 'POST') {
    return respond({ error: 'method_not_allowed' }, 405);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return respond({ error: 'invalid_json' }, 400);
  }

  if (!payload || typeof payload !== 'object') {
    return respond({ error: 'invalid_enquiry' }, 400);
  }

  const enquiry = payload as Record<string, unknown>;
  const name = typeof enquiry.name === 'string' ? enquiry.name.trim() : '';
  const phone = typeof enquiry.phone === 'string' ? enquiry.phone.trim() : '';
  const course = typeof enquiry.course === 'string' ? enquiry.course.trim() : '';
  const message = typeof enquiry.message === 'string' ? enquiry.message.trim() : '';

  if (!name || name.length > 120 || !phone || phone.length > 30 || course.length > 150 || message.length > 2000) {
    return respond({ error: 'invalid_enquiry' }, 400);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  const fromEmail = Deno.env.get('RESEND_FROM_EMAIL');

  if (!supabaseUrl || !serviceRoleKey) {
    console.error('Missing required Supabase function secrets.');
    return respond({ error: 'server_not_configured' }, 500);
  }

  try {
    const saveResponse = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
      method: 'POST',
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        name,
        phone,
        course: course || null,
        message: message || null,
      }),
    });

    if (!saveResponse.ok) {
      console.error('Could not save enquiry:', await saveResponse.text());
      return respond({ error: 'save_failed' }, 500);
    }
  } catch (error) {
    console.error('Could not save enquiry:', error);
    return respond({ error: 'save_failed' }, 500);
  }

  if (!resendApiKey || !fromEmail) {
    console.error('Missing required Resend function secrets.');
    return respond({ saved: true, notificationSent: false });
  }

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: ['gyansagar9934@gmail.com'],
        subject: 'New enquiry from Gyan Sagar Coaching website',
        text: [
          'A new enquiry was submitted on the Gyan Sagar Coaching website.',
          '',
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Course: ${course || 'Not specified'}`,
          `Message: ${message || 'Not provided'}`,
        ].join('\n'),
      }),
    });

    if (!emailResponse.ok) {
      console.error('Could not send enquiry notification:', await emailResponse.text());
      return respond({ saved: true, notificationSent: false });
    }
  } catch (error) {
    console.error('Could not send enquiry notification:', error);
    return respond({ saved: true, notificationSent: false });
  }

  return respond({ saved: true, notificationSent: true });
});
