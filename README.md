# night out vibe check

a one-page questionnaire you can send around. three questions:

- **01 — how would you describe your nights out in one word?** → live word cloud, words grow as more people say them
- **02 — what's your craziest rave experience?** → open-ended answers shown as bubbles
- **03 — how would you describe your style?** → multi-select poll (y2k, streetwear, baddie, girly, fairy, alt, clean girl, other) shown as bars

everyone gives a name, email and instagram first, so you always know who said what.
answers appear the second they're sent. everything is lowercase on purpose.

the whole site is one file: `index.html`. no build step, no dependencies.

## where the answers go

the page tries three things, in this order:

1. **published as a claude artifact** — the page saves new versions of itself, so every
   person who opens the link sees everyone else's answers. nothing to set up. people need
   an *editable* link for their answer to save; a view-only link shows them the results but
   can't record theirs.
2. **your own endpoint** — set `ENDPOINT` at the top of the `<script>` in `index.html` to a
   url that accepts a `POST` with a json body (a google apps script web app, formspree, etc).
   each answer is posted there as it's sent. use this if you host the file yourself, e.g. on
   github pages.
3. **this browser only** — with neither of the above, answers stay in the visitor's own
   browser and the page says so. fine for trying it out, useless for collecting.

### hooking up a google sheet (option 2)

1. in a google sheet: extensions → apps script, paste:

   ```js
   function doPost(e) {
     var r = JSON.parse(e.postData.contents);
     SpreadsheetApp.getActiveSheet().appendRow([
       r.at, r.name, r.email, r.instagram, r.word, r.story,
       (r.styles || []).join(' / '), r.styleOther
     ]);
     return ContentService.createTextOutput('ok');
   }
   ```
2. deploy → new deployment → web app → execute as *me*, access *anyone*.
3. copy the web app url into `ENDPOINT` in `index.html`.

## host view

the `host access` link at the bottom asks for a passcode and then shows every response in a
table, with **download csv** and **copy csv**. the passcode is `golden` — change `HOST_CODE`
at the top of the `<script>` in `index.html`.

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
