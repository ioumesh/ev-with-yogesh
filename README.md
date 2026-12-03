# EV With Yogesh

This Next.js app includes a five-section homepage, two calculators for EV range and EV vs petrol savings, and an interactive 15-point buying checklist with a text download.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` to generate a static export in `out/`. The export can be served by any static web server.

The EV Range and EV vs Petrol Savings calculators use editable vehicle presets. Their assumptions are shown below the results. The video library uses a static snapshot of the official YouTube channel, with 26 long-form videos and 76 Shorts at the time of import. Entries have direct YouTube links, official thumbnail URLs, and topic labels based on titles. The social cards link to the official accounts and use their profile images. The XEV 9S hero image is credited to autoX in the app.
# ev-with-yogesh

## Update site content

- `config/site.js` holds branding, social links, hero copy, stats, checklist items, and video categories.
- `config/videos.json` holds the YouTube catalog. Each entry contains its YouTube ID, title, thumbnail, format, and topic.
- `config/calculators.js` and `config/savings.js` hold calculator presets, assumptions, and field settings.
- `npm run build` regenerates the downloadable landscape checklist PDF and text file from the checklist config. Video players load after a viewer chooses Play, and each video also has a new-tab YouTube link.

The doubt form uses FormSubmit for email delivery. Set `NEXT_PUBLIC_DOUBT_FORM_RECIPIENT` at build time or set the confirmed recipient alias in `config/site.js`. FormSubmit requires a one-time confirmation from the receiving inbox. Use its confirmed alias for future builds so the recipient email is kept out of the public page source. With an empty recipient the form is disabled and points visitors to Instagram.

### EmailJS with Gmail

In EmailJS, connect Gmail as an email service and create a template with a fixed **To Email** equal to the receiving inbox. Set **Reply To** to `{{email}}` and use `{{name}}`, `{{message}}`, and `{{consent}}` in the template body. Configure `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` in `.env.local` before building. When all three are set, the form uses EmailJS and displays that provider in the consent text.
