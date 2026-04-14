# Job Outreach Mailer

Node.js mailer to send your job application email (with resume attachment) to a list of HR contacts.

## Setup

1. Install dependencies:
   - `npm install`
2. Copy env template:
   - `cp .env.example .env`
3. Edit `.env` with your SMTP credentials.
   - For Gmail, use an App Password (not your account password).

## Run

- Dry run (recommended first): `npm run dry-run`
- Live send: `npm run send`

## Template types

Set `TEMPLATE_TYPE` in `.env` to choose the email wording:

- `exact_position` - for applying to a specific role opening.
- `possible_openings` - for asking about current or upcoming opportunities.

Template placeholders are controlled via `.env`:

- `ROLE_TITLE` - job title used in the exact-position template.
- `HR_NAME` - recipient greeting name (for example: `Sarah`).
- `COMPANY_NAME` - company name used in body copy.
- `CONTACT_EMAIL` - contact email shown in signature.
- `LINKEDIN_URL` - LinkedIn profile shown in signature.

## Update recipients

Edit `src/config/hrEmails.json`.

## Notes

- Duplicate emails are automatically removed.
- Sending is delayed between recipients using `SEND_DELAY_MS` to reduce spam risk.
- Keep `DRY_RUN=true` until you verify everything.
