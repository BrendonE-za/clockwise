/* Public pages talk to the same database as the app, using the public (anon) key only.
   They can send a deletion request and set a new password from an email link — nothing else. */
window.CW = {
  url: 'https://cxzicmjskyntcspzsxxm.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN4emljbWpza3ludGNzcHpzeHhtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA0ODMwNTcsImV4cCI6MjEwNjA1OTA1N30.hgCBWA1OVu28YUXGSYO7pfY_6yvkIy9dpwBlkOQMJLM',
  contact: 'clockwise.staffapp@gmail.com'
};
try { const d = JSON.parse(localStorage.getItem('clock.dev') || 'null'); if (d && d.url) { CW.url = d.url; CW.key = d.key; } } catch (e) {}   // local testing only
