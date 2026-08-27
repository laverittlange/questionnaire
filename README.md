# girls night out

a questionnaire about beauty, style and nightlife you can send around. you click through it a page at a time, and each
page shows what everyone else said — under their alias, never their name:

- **cover** — the title, "talk to me girl", what the study is about, and a note that
  answers are shown on screen and stay anonymous
- **your deets** — first and last name, an alter ego (alias) and instagram. only the alias
  is ever shown on screen; empty fields get a dark pink border
- **what's your craziest experience at a club?** — open ended. the ↑ button sends your
  answer into the pink sky where it joins the others as a floating bubble; **next page**
  sits to the right of the field, out of the way of typing
- **what song do they NEED to play?** — a neon word cloud; add as many songs as you like,
  repeats grow and carry a count, yours glowing brighter
- **what was your most memorable rave experience?** — open ended, its own page of bubbles
- **how would you describe your style?** — y2k, streetwear, baddie, girly, alt,
  clean girl, rave bae, disco, glam, other. the number on the right is how many people
  said it
- **last question — when is the party over?** — one pick from six
- **thank you** — "i may be in touch to chat further", with the link to share on

the title lettering is gothic chrome, no outline. each question page shows how far along you are (1/5 … 5/5). the background carries
drifting pastel clouds, twinkling sparkles, and a trail of hot pink stars that follows the
cursor. answers are held on the device while you click through and saved once, on finish,
so nothing reloads mid-flow. everything is lowercase on purpose.

the whole site is one file: `index.html`. no build step, no dependencies.
## where the answers go

the page tries three things, in this order:

1. **published as a claude artifact** — the page saves new versions of itself, so every
   person who opens the link sees everyone else's answers. nothing to set up. people need
   an *editable* link for their answer to save; a view-only link shows them the results but
   can't record theirs.
2. **your own endpoint** — set `ENDPOINT` at the top of the `<script>` in `index.html` to a
   google apps script web app url. each answer is `POST`ed there as it's sent, and on load
   the page `GET`s everyone's answers back so the bubbles and the cloud fill in for every
   visitor. use this if you host the file yourself, e.g. on github pages.
3. **this browser only** — with neither of the above, answers stay in the visitor's own
   browser and the page says so. fine for trying it out, useless for collecting.

### hooking up a google sheet (option 2)

`apps-script.gs` in this repo is the whole thing, ready to paste.

1. make a new google sheet.
2. extensions → apps script. delete whatever is in the editor, paste the contents of
   `apps-script.gs`, save.
3. deploy → new deployment → web app → execute as **me**, access **anyone**. copy the
   `/exec` url it gives you.
4. put that url in the `ENDPOINT` line near the top of the `<script>` in `index.html`.

google will warn that the app "isn't verified" — that's normal for a personal script and
names you as the developer. advanced → go to (unsafe) → allow. the people answering the
questionnaire never see any of this; they never touch google at all.

the script keeps two halves apart on purpose: `doPost` writes the full row to your sheet
(name and instagram included), `doGet` hands back only the public fields — alias, answers,
styles — so a visitor's browser never receives anyone's real name or instagram. to see who
answered, open the sheet.

### hosting it on github pages

the repo is public and `index.html` sits at the root, so: settings → pages → source
*deploy from a branch* → pick this repo's default branch, folder `/ (root)` → save. a
minute later it's at `https://<user>.github.io/questionnaire/`.

pages is a plain file host with no backend, so option 1 above does not work there — wire up
option 2 first, or answers will go nowhere.

## host view

there is no host link on the page. add `#host` to the end of the url — e.g.
`…/artifact/xxxx#host` — and a passcode box appears; the code is `golden`, and it opens a
table of every response with **download csv** and **copy csv**. change `HOST_CODE` at the
top of the `<script>` in `index.html` to set a different code.

heads up: the passcode only hides the table. the answers, emails and handles included, are
part of the page, so anyone technical enough to open view-source can read them. only send the
link to people you'd send the guest list to.

## changing things

everything you'd want to edit sits at the top of the `<script>` block or in the `SHELL`
string just under it:

- `STYLES` — the poll options and their emoji
- the question text — search for `class="q"`
- colors and type — the `:root` block at the top of `<style>`

## running it locally

open `index.html` in a browser, or `npx http-server .` and visit the printed url.
