# Arisuu — Bloxburg Build Portfolio

A cozy, earthy-toned Bloxburg portfolio with your uploaded build screenshots, interactive gallery, bubble-pop sounds, custom crosshair, and your connected Google Forms commission request form.

## Your website files

- `index.html` — the complete website.
- `assets/` — your Bloxburg portfolio images and contact sheet.
- `google-form-config.js` — already connected to your Google Form responder link.
- `Create-Arisuu-Google-Form.gs` — the setup script used to create your Google Form, response spreadsheet, and Gmail notification trigger. Keep this for your own records; **do not run the setup function again**, because your form has already been created.

## The commission form is connected

The commission section embeds your Google Form directly in the website. It asks for Roblox username, contact email, build type, preferred style, budget, payment method, and optional notes. The payment choices are:

- Bloxburg Cash
- Robux
- Real-life money

The form is configured to send new-response notifications to `namisasitoula@gmail.com` through the Apps Script trigger created during setup. Form responses are stored in the Google account that owns the form and its linked spreadsheet.

## View requests privately

1. Visit [Google Forms](https://forms.google.com/) and sign in to the same Google account you used to create the Arisuu form.
2. Open **Arisuu | Bloxburg Build Request**.
3. Select the **Responses** tab to view submissions.
4. You can also use the linked **Arisuu | Bloxburg Build Requests** spreadsheet in Google Drive.

The website's **owner access** button opens Google Forms. Google sign-in controls access to your responses; the public website does not show the response list.

## Upload to GitHub Pages

Upload the *contents* of this folder to the root of your GitHub repository, keeping this structure:

```text
your-repository/
├── index.html
├── google-form-config.js
├── README.md
├── Create-Arisuu-Google-Form.gs
└── assets/
    ├── warm-cottage-garden.jpg
    ├── modern-evening-exterior.jpg
    ├── ...other Bloxburg photos...
    └── contact_sheet.jpg
```

The `assets` folder must sit beside `index.html`, not inside another folder. Then enable **Settings → Pages → Deploy from a branch → main → /(root)**.

## Important notes

- The public website contains only the Google Form responder link. Do not add the private editor link or private response spreadsheet link to the website.
- The form and spreadsheet are private to the Google account that owns them unless you deliberately share them.
- For real-life payment arrangements, involve a parent or guardian and agree on terms safely before any work starts. Never request passwords, payment card details, or private account information.
- Bubble sounds start after visitor interaction and can be turned off with the sound toggle. The custom cursor is shown on desktop pointer devices; mobile uses the normal touch cursor.
