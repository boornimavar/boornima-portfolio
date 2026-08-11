# Résumé

`resume.html` is the source. The PDF the site links to is
`../public/Boornima_SP_Frontend_Developer.pdf`.

## Editing

Open `resume.html` and edit the markup. It is deliberately plain HTML with the
styles inline at the top — there is no build step and nothing to install.

It is built to survive applicant tracking systems, so keep these rules when you
change it:

- **One column.** No tables, no floats, no side-by-side layout.
- **No images, icons, logos or skill bars.** Parsers cannot read text inside
  graphics, and anything they cannot read is text you did not send.
- **Keep the standard headings** — Summary, Technical Skills, Experience,
  Education, Projects. Parsers look for these exact words.
- **Web-safe fonts only** (currently Arial with a Helvetica fallback).
- **Stay on one page.** You are early career; two pages invites the question of
  what is padding it.

## Regenerating the PDF

Either use the browser — **File → Print → Destination: Save as PDF**, with
margins set to *Default* and "Headers and footers" switched **off** — or run:

```sh
npm run resume
```

That script prints the PDF straight from Chrome to `public/`, which is where
the site serves it from.

After regenerating, check two things: that it is still **one page**, and that
the text is still **selectable** in the PDF (if you cannot select it, an ATS
cannot read it).

## Tailoring per application

Copy `resume.html` before editing it for a specific role, and change the
Summary line and the ordering of the skills to match the job description's
vocabulary — if a posting says "React.js" rather than "React", say React.js.
Do not stuff keywords; a parser scores you, but a person decides.

## Before you send it anywhere

- Replace `boornima.dev` in the header with the URL this portfolio is actually
  deployed at. It is marked with a `TODO` comment in `resume.html`.
- Keep the filename `Boornima_SP_Frontend_Developer.pdf`. Recruiters see the
  filename, and `resume_final_v3.pdf` is a small self-inflicted wound.
