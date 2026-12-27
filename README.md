# Julius & Lucy — Digital Wedding Invitation

A mobile-first, responsive single-page wedding invitation web app built with plain HTML, CSS, and JavaScript (no build step required).

## Quick Start
Open `index.html` directly in any browser, or upload this entire folder to Netlify Drop, GitHub Pages, Vercel, or Cloudflare Pages to share it online.

## How to Customize
All editable details live in **`config.js`**:
- **Background Music:** Drop your audio file into this folder and name it `wedding-song.mp3` (or update `audio.src` in `config.js`). Playback starts softly when a guest clicks **OPEN INVITATION**, and guests can toggle it anytime using the floating bottom-right music button.
- **Couple Slideshow Photos:** Replace `images/julius-lucy-1.jpg` through `images/julius-lucy-4.jpg` with new photos, or add/edit entries inside `slideshow.photos` in `config.js`.
- **Event Dates & Countdown:** Update `couple.heroDate`, each venue's `date`, and `countdown.targetIso` (using GMT+1 offset `+01:00`, currently set to `2027-03-29T10:00:00+01:00`). When the countdown date has passed, the timer cleanly displays `00 00 00 00` with `"Happily Married!"`.
- **Venues, Maps Links, RSVP & Gift Box:** Update `venues`, `rsvp`, `schedule`, `dressCode`, and `gift` directly in `config.js`.
