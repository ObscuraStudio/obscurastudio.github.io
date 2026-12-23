# Editing notes

Every change pushed to `main` is live a minute or two later.

## Change the content

Everything on the page is in **`js/content.js`**. Open it in Rider or any editor; the comments say what each part is.

| I want to ... | Do this in `js/content.js` |
| --- | --- |
| change name, job titles, punchline, about text and tool list | `person` |
| show a thumbnail on a YouTube video | save the image into `media/thumbs/`, set `poster: "media/thumbs/name.jpg"` |
| add the showreel | `showreel`: set `youtube` (video ID) or `file` |
| show a word in red | put stars around it in any text: `"built on *GAS*"` |
| add a silent loop to a system card | put the file in `media/loops/`, set `loop: "media/loops/name.mp4"` on that system |
| add the full clip behind a loop | set `file: "media/name.mp4"` or `youtube` on the same system; the loop gets a "Full clip" button |
| add a clip to a system without a loop | leave `loop` empty, set `file: "media/name.mp4"` |
| add or remove a system | copy or delete a block in `inari.systems` |
| change the game's title logo or the banner picture | `inari.logo`, `inari.banner` |
| describe my part on a studio game | fill `mine` on that item |
| add another game | copy a block in `studio.items` or `recent.items` |
| add trailer posters | add blocks to `music.trailers.posters` (image in `media/posters/`, optional audio and link) |
| add or change a band | `music.bands` |
| edit the career stations | `career.items` |
| change the contact icons in the top bar | `contact.ways` |
| change or remove the logo beside the name | `person.mark` |
| change or remove the studio logo in the footer | `footer.logo` |
| hide empty frames and notes | set `draft: false` at the top |

A YouTube video ID is the 11 characters after `v=` in the video's address.

## Files

```
index.html          page shell, title and description for search engines
js/content.js       ALL text, links and videos  <- the file you edit
js/site.js          builds the page from content.js
css/style.css       look: colours and typefaces are set at the top
css/fonts.css       typeface files (generated, leave as is)
fonts/              the typefaces, served from your own site
media/              your clips, posters and audio
impressum.html      legal notice
datenschutz.html    privacy policy
.nojekyll           tells GitHub Pages to serve the files as they are
```

## Good to know

- Loops are short silent clips (6 to 10 seconds, about 1 to 3 MB) that play only while they are on screen.
  Make them MP4 (H.264), not GIF: GIF has 256 colours and bands badly in dark scenes. One encode that works:
  `ffmpeg -ss 00:00:03 -t 8 -i take.mkv -vf "scale=1280:-2,fps=60" -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -an -movflags +faststart name.mp4`
- Give every loop a `poster`: it shows while the loop loads and to visitors who have animations switched off.
- Keep clips short and small (under 15 MB each). Long videos belong on YouTube; the page only contacts
  YouTube when a visitor presses play.
- The page loads nothing from other servers by itself: no trackers, no cookies, fonts are local.
- Japanese text can be changed freely; the display typeface covers the full character set.
- Typefaces: Shippori Mincho B1 and Zen Kaku Gothic New, both under the SIL Open Font License.
- If you change `css/style.css` yourself, raise `STYLE_VERSION` at the top of `js/site.js` by one, so every browser picks up the new styles at once.
