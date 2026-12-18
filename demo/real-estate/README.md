# Real estate enquiry demo (NEXORA)

A mobile-first property enquiry form connected to the n8n workflow
"REAL ESTATE — Lead Capture & Qualification CRM" (id `MNAxyJTdzGOjQSBR`).

| Page | Path |
| --- | --- |
| Enquiry form | `/demo/real-estate/` |
| Printable QR code | `/demo/real-estate/qr.html` |

## How it works

1. The form validates the details in the browser, then POSTs JSON to the n8n
   **Website Enquiry Webhook** (`/webhook/property-enquiry`) with these fields:
   `full_name, email, phone, intent, preferred_location, property_type, min_budget,
   max_budget, bedrooms, bathrooms, furnishing, timeline, additional_info, consent,
   submittedAt, formMode`.
2. n8n runs the normal workflow: validate, Lead ID, score, HOT/WARM/COLD,
   Google Sheets CRM, customer acknowledgement, sales alert.
3. The **Build Website Response** node replies once, at the end, with only what
   actually happened (`ok`, `lead_id`, `classification`, `score`, `steps.*`).
4. The page shows the success screen only when `ok` is true and
   `steps.crm_saved` is true. Everything else shows an error and keeps the details.

## Configuration

All settings come from environment variables (or a local `.env`, see `.env.example`):

| Variable | Meaning |
| --- | --- |
| `RE_WEBHOOK_URL` | Public HTTPS webhook URL used by phones and the live site |
| `RE_LOCAL_WEBHOOK_URL` | Used instead when the page is opened from localhost |
| `RE_PUBLIC_FORM_URL` | Address encoded in the printable QR code |
| `RE_CURRENCY` | Label next to the budget fields |
| `RE_FORM_MODE` | `live` (default) or `test` (rows labelled "Website (test)") |

Then run `py scripts/build_demo_config.py` to regenerate `config.js`.
No secrets belong here: the browser calls the webhook directly, so the URL is public anyway.
The webhook only accepts browser calls from the origins listed in the n8n node
(`allowedOrigins`: the Render site and localhost:8080).

## Making the webhook reachable from phones

n8n runs on the laptop (Docker, port 5678). Tailscale Funnel publishes only the
webhook path, on its own port, so the n8n editor and Jarvis stay private:

```
tailscale funnel --bg --https=8443 --set-path /webhook/property-enquiry http://127.0.0.1:5678/webhook/property-enquiry
tailscale funnel status          # check
tailscale funnel --https=8443 off   # switch it off after the meeting
```

The laptop, Docker and n8n must be running during the demo, and the workflow must be active.

## QR code

Open `qr.html`, check the address, then **Download PNG** (about 1200 px), **Download SVG**
(any size) or **Print** (A4 card, code about 9 cm wide). Error correction level Q.
Print it at 3 cm or larger, dark on white, and keep the white border.
QR encoder: Kazuhiko Arase's QRCode for JavaScript (MIT), bundled in `vendor/nx-qr.js`.
