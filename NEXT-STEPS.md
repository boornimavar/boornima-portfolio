# Next steps

Ordered by how much each one changes your odds. Items 1–3 should happen before
the site goes live.

---

## 1. Rotate a leaked secret and remove it from git history — do this first

`backend/.env` is **currently tracked in the public `wishlist-santa` repo**, and
it contains `SECRET_KEY` — the value Flask uses to sign session cookies. Anyone
who reads it can forge a session for any user of that app. Two earlier commits
tried to remove it (`31a113f`, and again later) but it was re-added in `8cab316`,
so it is still in `HEAD`. There is also no `.gitignore` in `backend/`.

Fix it in this order:

```sh
cd wishlist-santa

# 1. Stop tracking it, and make sure it cannot come back.
printf '.env\ninstance/\n__pycache__/\n*.pyc\n' > backend/.gitignore
git rm --cached backend/.env
git add backend/.gitignore
git commit -m "Stop tracking backend/.env and ignore local artefacts"
git push
```

Then **generate a new `SECRET_KEY`** and set it as an environment variable in the
Render dashboard rather than in a file:

```sh
python3 -c "import secrets; print(secrets.token_hex(32))"
```

The old value is still recoverable from git history. If you want it gone
properly, use `git filter-repo` (or GitHub's support for history rewriting) —
but rotating the key is what actually removes the risk, and it takes a minute.

While you are there: `searchable-user-directory/frontend/.env` is also tracked.
That one only holds a public API URL, so it is not a security problem — but add
it to `.gitignore` and commit a `.env.example` instead, because a reviewer
noticing a committed `.env` will assume the worst before they check.

**Why this is first:** this portfolio's whole job is to send engineers to your
GitHub. A committed secret in a featured project undoes the good impression the
case study just made.

## 2. Fix the repo hygiene a reviewer will see

The case studies are honest about trade-offs, which is a strength. These are
different — they are things that look careless rather than considered:

- **`workout-tracker/README.md` contains the contents of `requirements.txt`.**
  The README is the first thing anyone opens. Replace it with a real one: what
  the app does, the Google Sheets setup, how to run it.
- **`searchable-user-directory` has no error state.** `App.jsx` catches API
  failures with `console.error`, so a failed request renders exactly like "no
  results". Add an error state and a loading state — it is maybe thirty minutes,
  and it removes the one gap between what that repo's README promises and what
  the code does.
- **`inventory-reorder-alert` exists twice.** Careful which one you touch: the
  **typo'd `inventory-reorder-alertt` is the one holding the code**, and the
  site's "Also built" link points at it. Rename `inventory-reorder-alertt` to
  `inventory-reorder-alert` on GitHub (delete the empty one first to free the
  name), then update the `repo` URL in `src/content/projects.ts`. GitHub
  redirects renamed repos, but the site should not rely on that.
- **`popcorn-` has a trailing dash and no README.** Rename or archive it.
- **`fairshare` and `footsteps` still have the default Create React App
  README.** Either write two paragraphs each or make them private. A repo whose
  README says "You can learn more in the Create React App documentation" reads
  as abandoned.
- **Pin your three case-study repos** on your GitHub profile, in the same order
  as the site: `searchable-user-directory`, `wishlist-santa`, `workout-tracker`.
  Unpinned, a visitor lands on `student-card` and `pizza` first.

## 3. Add demo credentials to Wishlist Santa

The live demo opens on a login wall. A recruiter will not create an account.
Seed one read-only demo user with a couple of events and wishes, and put the
credentials in the README and on the demo page itself:

> Demo login — username `demo`, password `demo1234`

Also worth knowing: the free Render instances sleep, so the first request takes
30–100 seconds. I have measured all three demos and they do work, and each case
study now says so — but the fastest fix is a paid instance or a cron ping if you
start getting interview traffic.

## 4. Make LinkedIn match

For junior roles in India, more recruiters will find you on LinkedIn than on the
site. Right now the site is doing work LinkedIn is not.

- **Headline:** `Front-End Developer | React, JavaScript, Node.js, Flask | Open to junior front-end / full-stack roles`
  Your own phrasing — "Front-end focused, full-stack capable" — works well here
  too. This is exactly the place for it: LinkedIn headlines are for sorting.
- **About:** the Summary from the résumé, near enough verbatim.
- **Featured:** link the portfolio and the three demos.
- **Open to work:** switch it on with the role titles set.
- **Skills:** add React, JavaScript, Node.js, Express, MongoDB, Flask, Python,
  Ruby on Rails, REST APIs, Git. LinkedIn recruiter search is keyword-driven,
  and skills you have not listed are skills you do not appear in results for.

## 5. Learn TypeScript next — it is your highest-leverage gap

Almost every junior React posting now lists TypeScript. You have the advantage
that this site is written in it, so you have a real codebase to learn on rather
than a tutorial. Two suggestions, in order:

1. Read every file in `src/` here until you can explain each type annotation.
   The README has a section listing the questions an interviewer would actually
   ask about this codebase — work through those answers out loud.
2. Then convert `searchable-user-directory`'s frontend to TypeScript. It is
   small, you already know the domain, and "I migrated a JavaScript React app to
   TypeScript" is a concrete, checkable thing to say in an interview.

After TypeScript, the next gap is **testing**. Nothing in your portfolio has a
single test, and interviewers notice. One `useDebounce` test and one API test
with Vitest would let you speak to it honestly.

## 6. Know that a portfolio raises conversion — it does not create traffic

This is the part that gets missed. A strong site improves your odds *once a
human looks at you*. It does not put humans in front of you. What does:

- **Referrals.** By a wide margin the highest-yield channel for a first role.
  Ask your DaySpring mentor whether they would refer you, and message the
  engineers you worked with — a referral from someone who has seen you write
  Rails is worth more than fifty applications.
- **Apply to fewer roles, more carefully.** Twenty tailored applications beat two
  hundred generic ones. Tailor the résumé Summary line and the skills order to
  each posting's vocabulary.
- **Naukri / Instahyre / Wellfound** matter in the Indian market. Keep the
  keywords aligned with the résumé.
- **Be visible.** Write up one of these case studies as a post. The Wishlist
  Santa cross-site cookie debugging story is genuinely useful to other people and
  costs you nothing you have not already written.

## 7. What I still need from you to strengthen the site

- **The deployed URL.** This is the one thing blocking the résumé from being
  sendable. `boornima.dev` is a placeholder in `src/content/site.ts` (it feeds
  the canonical URL, the sitemap and the Open Graph tags). I have **removed the
  portfolio link from the résumé entirely** rather than ship a PDF that links to
  a domain which does not resolve — a dead link on a résumé is worse than no
  link. `resume/resume.html` has a commented-out line ready: put the real URL in,
  run `npm run resume`, and it is back.
- **Relocation.** Not on the site at all right now. "Open to relocation" widens
  the funnel considerably for junior roles concentrated in Bengaluru, Chennai and
  Hyderabad. Tell me which is true and I will add it beside the availability dot.
- **The AI Documentation Assistant.** I removed it: it was the lead project with
  no repo and no demo, which costs more trust than it earns. If there is code,
  send me the repo and I will assess whether it strengthens or dilutes the set.
  If it was internship work you cannot share, say so and I will list it as an
  unlinked entry rather than leaving a gap.
- **Notice period / availability date**, if you are not immediately available.
- **Anything measurable from DaySpring** that a mentor would confirm — a number
  of features shipped, a bug count, a process you sped up. I deliberately did not
  invent any metrics, so every bullet is currently qualitative. One real number
  would strengthen that section, but only if it is genuinely yours.
- **Confirm Tailwind CSS.** I listed it under Front End on the résumé on the
  basis that this portfolio uses it. If you would rather not be asked about it in
  an interview yet, say so and I will move it to "Learning".
- **Check the HSC dates.** Your resume gave 2020–2021 for the Higher Secondary
  Certificate, which is normally a two-year course. I have carried the dates
  through unchanged, but confirm them — a date a recruiter reads as wrong costs
  more than the line is worth.
- **I removed Java from the résumé skills.** It was on your old one, but nothing
  in your projects or internships backs it up, and it was the only entry that
  broke the rule that every claim on these documents is checkable. If you are
  comfortable being interviewed on it, say so and I will put it back.
