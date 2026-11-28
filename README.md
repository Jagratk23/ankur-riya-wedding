# Ankur & Riya — Wedding Invitation Website

Mobile-first Indian printed-card wedding invitation built with pure HTML, CSS, and JavaScript.

## Uploading Your Images Later

1. **Pre-Wedding Shoot Photos**
   - Drop your photos into `images/prewedding/` named:
     - `photo-1.jpg`
     - `photo-2.jpg`
     - `photo-3.jpg`
     - `photo-4.jpg`
     - `photo-5.jpg`
   - Or add/rename captions and paths in `js/config.js` under `preWeddingPhotos`.
   - Until photos are placed in `images/prewedding/`, arched cream-and-gold monogram placeholders render automatically, and you can also test photos right in the browser using the **Preview Your Photos** button.

2. **Optional Celebration & Venue Photos**
   - Drop event images into `images/events/` (`chauki.jpg`, `sangeet.jpg`, `haldi.jpg`, `barat.jpg`) to replace the gold line-art on celebration cards.
   - Save `images/venue.jpg` to display a photo of Lal Haveli on the Venue card.

## Updating Parent Names & RSVP Phone Numbers

Open `js/config.js`:
- Edit `families.groomParents` and `families.brideParents`
- Edit `rsvp.contacts` (names & phone numbers) and optional `rsvp.whatsappNumber`
