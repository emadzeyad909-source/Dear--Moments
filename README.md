# Coquette Rose Birthday

Password: `birthday`

## Run it on your computer
1. Extract the ZIP (on Windows: right-click > Extract All). Don't open files from inside the ZIP.
2. Double-click `index.html`.

Optional local server, if you have Python: open a terminal in this folder, run
`python -m http.server 8000`, then visit http://localhost:8000

## Edit the content
Open `js/script.js` in a text editor. The settings are at the top, under **EDIT EVERYTHING HERE**.
Keep the quotes and commas, save, then refresh the browser.

| To change | Setting |
|---|---|
| Name | `recipientName` |
| Password | `password` |
| Birthday date | `birthdayDate` |
| Birthday message | `letterTitle`, `letterLines`, `letterSignature` |
| Photos and captions | `photos` |
| Music and its title | `music`, `musicTitle` |
| Final messages | `finalWish`, `finalReason`, `finalButton`, `finalNote` |

**Photos:** copy them into `assets/images/placeholder-photos/` and update each `src`.
Portrait pictures (about 8:9) fit best. Keep each under about 500 KB.
File names must match exactly, including capital letters.

**Music:** replace `assets/audio/background-music.mp3` with your own MP3 using the same name,
or add a new file and change `music`. The included tune is a simple generated music-box melody.
Music plays only after pressing the play button.

## Publish and get a link
**Netlify (easiest):** go to https://app.netlify.com/drop, drag the whole `Coquette-Rose-Birthday`
folder onto the page, create a free account if asked, and copy the link.

**GitHub Pages:** create a public repository, upload the contents of this folder (so `index.html`
is at the top level), then Settings > Pages > Deploy from a branch > main > / (root).

Anyone with the link can read the source, including the password and message.
Don't put private information in the site. Test the link on a phone before sending it.

## Folders
- `index.html`, `css/style.css`, `js/script.js`: the site
- `assets/images/`: artwork and photos
- `assets/audio/`: music
- `assets/fonts/`: a note only (fonts come from Google Fonts)
