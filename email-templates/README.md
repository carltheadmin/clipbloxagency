# ClipBlox — Branded Supabase Auth Email Templates

Paste these into **Supabase Dashboard → Authentication → Emails → Template** for each email type.
They match the ClipBlox dark brand (#0A0A0A background, #D71920 accents).

The `{{ .ConfirmationURL }}` placeholder is supplied by Supabase — keep it exactly.

---

## Confirm signup ("Confirm your email address")

```html
<h2 style="color:#ffffff;font-family:Segoe UI,Roboto,Arial,sans-serif;">Welcome to ClipBlox</h2>
<p style="color:#a1a1aa;font-family:Segoe UI,Roboto,Arial,sans-serif;line-height:1.7;">
  Thanks for signing up. Confirm your email address to activate your account.
</p>
<p>
  <a href="{{ .ConfirmationURL }}"
     style="display:inline-block;background:#d71920;color:#ffffff;text-decoration:none;padding:13px 26px;border-radius:10px;font-weight:600;font-family:Segoe UI,Roboto,Arial,sans-serif;">
    Confirm email address
  </a>
</p>
<p style="color:#71717a;font-family:Segoe UI,Roboto,Arial,sans-serif;font-size:12px;">
  ClipBlox — Creator-Led Marketing &amp; Short-Form Content Distribution.<br />
  Questions? clipbloxnation@gmail.com
</p>
```

## Recovery ("Reset your password")

```html
<h2 style="color:#ffffff;font-family:Segoe UI,Roboto,Arial,sans-serif;">Reset your password</h2>
<p style="color:#a1a1aa;font-family:Segoe UI,Roboto,Arial,sans-serif;line-height:1.7;">
  We received a request to reset your ClipBlox password. Choose a new one below.
</p>
<p>
  <a href="{{ .ConfirmationURL }}"
     style="display:inline-block;background:#d71920;color:#ffffff;text-decoration:none;padding:13px 26px;border-radius:10px;font-weight:600;font-family:Segoe UI,Roboto,Arial,sans-serif;">
    Reset password
  </a>
</p>
<p style="color:#71717a;font-family:Segoe UI,Roboto,Arial,sans-serif;font-size:12px;">
  If you didn't request this, you can safely ignore this email.
</p>
```

## Email change ("Confirm your new email address")

```html
<h2 style="color:#ffffff;font-family:Segoe UI,Roboto,Arial,sans-serif;">Confirm your new email</h2>
<p style="color:#a1a1aa;font-family:Segoe UI,Roboto,Arial,sans-serif;line-height:1.7;">
  Follow the link below to confirm {{ .NewEmail }} as your new ClipBlox email address.
</p>
<p>
  <a href="{{ .ConfirmationURL }}"
     style="display:inline-block;background:#d71920;color:#ffffff;text-decoration:none;padding:13px 26px;border-radius:10px;font-weight:600;font-family:Segoe UI,Roboto,Arial,sans-serif;">
    Confirm new email address
  </a>
</p>
<p style="color:#71717a;font-family:Segoe UI,Roboto,Arial,sans-serif;font-size:12px;">
  If you didn't request this change, you can safely ignore this email.
</p>
```
