/**
 * Case-study content. Every technical claim here is traceable to a specific
 * line in the linked repository. No invented metrics, no invented features.
 */

export type Project = {
  slug: string;
  name: string;
  /** One line for the card. Should describe the problem, not the tech. */
  tagline: string;
  year: string;
  role: string;
  timeline: string;
  /** Kept to four on cards so the eye reads them as a sentence, not a wall. */
  stack: string[];
  fullStack: string[];
  live?: string;
  /** Honest warning where a free-tier host sleeps. Better than a recruiter
   *  clicking a link that appears broken. */
  liveNote?: string;
  /** Left out when the repository is private: no Code link is shown. */
  repo?: string;
  image: { src: string; alt: string; width: number; height: number };
  /** The skim layer: a recruiter reads only this. */
  tldr: string[];
  problem: string[];
  built: string[];
  architecture: {
    nodes: { label: string; sub: string }[];
    caption: string;
  };
  decisions: { title: string; body: string }[];
  challenge: { title: string; body: string[] };
  tradeoffs: { title: string; body: string }[];
  learned: string;
};

export const projects: Project[] = [
  {
    slug: "creative-lens",
    name: "Creative Lens",
    tagline:
      "Searches Meta's Ad Library and puts the well-designed ads first, with the AI running inside the visitor's own browser.",
    year: "2026",
    role: "Sole developer: search add-on, in-browser AI, website",
    timeline: "Oct to Dec 2026",
    stack: ["JavaScript", "Chrome extension", "CLIP", "Tesseract.js"],
    fullStack: [
      "JavaScript",
      "Chrome extension (Manifest V3)",
      "Transformers.js",
      "CLIP ViT-B/32",
      "Tesseract.js",
      "Web Workers",
      "IndexedDB",
      "Python",
      "PyTorch",
      "Pillow",
    ],
    live: "https://ad-snob.onrender.com/?demo=1",
    liveNote:
      "The link opens demo mode with made-up ads, because real searches need the team's helper add-on. The first search downloads the AI model (about 176 MB) once.",
    repo: "https://github.com/boornimavar/ad-snob",
    image: {
      src: "/work/creative-lens.webp",
      alt: "The Creative Lens search page: an industry list on the left, a search box, a live search panel counting pictures found, scored and design-led, and a grid of ad cards below.",
      width: 1440,
      height: 900,
    },
    tldr: [
      "Built for a design team that browses Meta's Ad Library for ideas: it searches, scores every picture for design quality and shows the best first, instead of thousands of ads in Meta's own order.",
      "Meta blocks searches from cloud servers, so there is no server. A Chrome add-on searches from the visitor's own browser and the AI (CLIP and OCR) runs in the page.",
      "The browser AI is a port of a Python pipeline and was checked against it: on 50 real ads the design-led verdict matched on all 50.",
    ],
    problem: [
      "Meta's Ad Library shows every ad that is running, in no useful order. A designer looking for good skincare ads scrolls past hundreds of plain product photos, text-heavy offers and repeats of the same picture in other sizes before finding one worth saving.",
      "The team wanted the library sorted by design quality, with copies of the same design grouped and ads that are not really about the search (a hiring poster in “food”) moved out of the way. And it had to cost nothing: no paid hosting, no paid APIs.",
    ],
    built: [
      "A static website and a small Chrome add-on. The visitor picks an industry or types a search. The add-on fetches the ads from Meta's public Ad Library pages, page by page, and hands them to the website, which scores each picture as it arrives and re-sorts the grid.",
      "Each picture gets a design score from CLIP (an image model) plus text measurements from OCR. Copies of one design are grouped with perceptual hashes, off-topic ads are hidden, and ads that have run for 90+ days in 3+ separate ads are tagged as likely winners. Saved ads live in the visitor's own browser, with a copy of the picture, because Meta's image links expire.",
    ],
    architecture: {
      nodes: [
        { label: "Website", sub: "static page, no server" },
        { label: "Chrome add-on", sub: "searches Meta, logged out" },
        { label: "Web Workers", sub: "CLIP fp16 + Tesseract.js" },
        { label: "IndexedDB", sub: "saved ads, model cache" },
      ],
      caption:
        "Everything happens on the visitor's computer. The site is plain files on a free static host; the add-on does the fetching and the workers do the scoring.",
    },
    decisions: [
      {
        title: "No server, because Meta refuses servers",
        body: "The first version searched from a server and got nothing back: Meta blocked the cloud host on the very first request, and a re-test months later still returned zero ads. Office Wi-Fi and phone hotspots worked fine. So the search had to happen on the user's own connection. First that meant a Windows app (1.4 GB unpacked, with PyTorch, CLIP and Tesseract bundled); later a Chrome add-on that searches from the browser, with its own cookies and no logged-in Facebook account.",
      },
      {
        title: "Port the Python AI to the browser, and prove it matches",
        body: "The scoring was written in Python with Pillow and PyTorch. Moving it to JavaScript meant matching small details: Pillow's bicubic resize, including Python's round-half-to-even, and the exact OCR image variants. I tried three ways to run CLIP: the 8-bit model drifted 5 points, WebGPU 0.8 points, and fp16 on WebAssembly was identical, so that is what ships. On 50 real ads the two versions agree on every design-led verdict, with an average score difference of 0.56 points (the rest comes from OCR word counts).",
      },
      {
        title: "Group duplicates without trusting one weak signal",
        body: "Brands run one design in many sizes and crops, so grouping copies matters. The Python version matched on image hashes and SIFT features, but SIFT alone chained 17 different skincare ads into one group, hiding them and wrongly marking the group a likely winner. The rule became: two ads whose text clearly differs are never merged on SIFT alone. The browser version drops SIFT entirely and gives identical groups on 3,890 test rows.",
      },
      {
        title: "Spend nothing",
        body: "The site is a free static host; the AI runs on the visitor's machine; the model is downloaded once and cached. Publishing to the Chrome Web Store costs a fee, so teammates install the add-on from a zip with a plain-words guide. Each choice gives up a little polish to keep the running cost at zero.",
      },
    ],
    challenge: {
      title: "Collecting more ads made the results worse",
      body: [
        "Meta's own site shows far more picture ads than the tool collected (around 290 for skincare against our 60 to 120), so I tried two fixes in one day.",
        "Asking Meta for image ads only looked obvious, but Meta's image filter leaves out carousel and multi-version ads, which are exactly the big-brand, design-led ones. The share of design-led ads in beauty fell from 62% to 5%. Paging past empty pages brought more ads, but Meta then sent tiny pages of about 4 ads with empty ones in between: 351 requests in 21 minutes for 175 image ads, a real risk of getting the network rate-limited.",
        "Both were reverted. The lesson was to measure each change with one real search before stacking the next one, and to treat “more data” as a hypothesis rather than an improvement.",
      ],
    },
    tradeoffs: [
      {
        title: "An add-on installed by hand",
        body: "Without the Web Store, each teammate loads the add-on unpacked and has to update it by hand. That is fine for a small team with a guide, and wrong for anyone outside it.",
      },
      {
        title: "Built on pages that can change",
        body: "Meta's official Ad Library API only covers political and social-issue ads outside the EU, so the tool reads the public Ad Library pages instead. If Meta changes those pages, searches break until the add-on is updated, and a rate-limited search simply returns zero ads, which the site explains instead of showing an empty grid.",
      },
      {
        title: "Close to the Python scores, not identical",
        body: "In-browser OCR reads slightly different words from native Tesseract, so a few design scores differ by up to 8.8 points. No verdict changed in testing, but scores near the cut-off can land on the other side.",
      },
    ],
    learned:
      "Where the code runs can be decided by someone else. Meta's blocking moved the whole product from a server to a desktop app to the browser, and what made each move safe was having a test that showed the new version gave the same answers as the old one.",
  },

  {
    slug: "doc-assistant",
    name: "AI-Powered Documentation Assistant",
    tagline:
      "A support-style chat widget that finds the documentation answering a plain-English question, matching on meaning rather than on keywords.",
    year: "2026",
    role: "Sole developer: retrieval backend, docs site and chat widget",
    timeline: "2026",
    stack: ["Python", "Flask", "sentence-transformers", "React"],
    fullStack: [
      "Python",
      "Flask",
      "MongoDB",
      "sentence-transformers",
      "PyTorch",
      "React",
      "Axios",
    ],
    liveNote:
      "Not deployed: it runs locally. The embedding model loads into memory at startup and pulls in PyTorch, which a free host does not fit comfortably, so the repository, with a seed script and a one-command backend, is the way to run it.",
    repo: "https://github.com/boornimavar/doc-assistant-ai",
    image: {
      src: "/work/doc-assistant.webp",
      alt: "A documentation site with a floating chat widget in the bottom-right corner; a plain-English question in the widget returns the matching help article.",
      width: 1440,
      height: 1000,
    },
    tldr: [
      "Semantic search, not keywords: the question and every document are turned into embeddings with a sentence-transformers model and matched by cosine similarity, so a question worded nothing like the article still finds it.",
      "A relevance threshold means that when nothing matches well enough, the assistant says it cannot help instead of returning the closest wrong answer.",
      "Retrieval, not generation: the answer is the real document content, so no model invents text and there is no paid API key needed to run it.",
    ],
    problem: [
      "A help center only helps if you already know what the article is called. Keyword search fails the exact case where people need help most: they describe a problem in their own words, like turning on two-factor auth, while the docs say enable 2FA, so the search returns nothing and they give up.",
      "I wanted the widget you see on SaaS products, where you ask in plain English and get the right article back, and I wanted to build the retrieval half honestly rather than handing the whole question to an LLM. That meant the matching had to work on meaning, and it had to know when it had no good answer.",
    ],
    built: [
      "A small documentation site in React with a floating chat widget in the corner, and a Flask backend that does the search. Eight sample articles, covering account setup, billing, 2FA, API keys and so on, live in MongoDB and are loaded by a seed script.",
      "On startup the backend pre-computes an embedding for every document with the multi-qa-MiniLM-L6-cos-v1 model. A question is embedded the same way and compared against all of them by cosine similarity, and the best match above a threshold is returned in full. Greetings and vague input are answered directly instead of being pushed through the search.",
    ],
    architecture: {
      nodes: [
        { label: "React docs + widget", sub: "article view, chat box" },
        { label: "Flask /ask", sub: "embeds the question" },
        { label: "vector_store", sub: "cosine vs. all docs" },
        { label: "MongoDB", sub: "8 seeded articles" },
      ],
      caption:
        "Every document is embedded once at startup and held in memory. Each question is embedded and scored against them, and only a match above the relevance threshold comes back, returned as the full source article.",
    },
    decisions: [
      {
        title: "Match on meaning, not on words",
        body: "Both the question and every document are encoded by a sentence-transformers model, multi-qa-MiniLM-L6-cos-v1, and compared by cosine similarity, so a question worded nothing like the article can still find it. That is the whole reason to do this instead of keyword search, which only works when the user already guesses the vocabulary the docs happen to use.",
      },
      {
        title: "Refuse to answer below a relevance threshold",
        body: "Cosine similarity always produces a closest document, even for a question the docs do not cover, and returning it anyway is how these systems produce confident nonsense. A similarity threshold drops matches that are not good enough, so when nothing is genuinely relevant the assistant says so. An honest refusal is worth more than a wrong answer delivered with certainty.",
      },
      {
        title: "Retrieval, not generation, on purpose",
        body: "The answer is the real document content, returned verbatim, with no LLM synthesising new text. That was a deliberate scope choice: it keeps the project runnable by anyone with no paid API key, and every answer is exactly something a person wrote rather than a paraphrase that might drift. The cost is that answers are whole articles rather than one tailored sentence, which is the first thing a generation layer would improve.",
      },
      {
        title: "Embed the documents once, at startup",
        body: "vector_store.py loads every document and embeds it when the server starts, rather than re-embedding on each request. Only the incoming question is encoded per request and then compared against the pre-computed set. For a fixed set of documents that is the right shape, and it front-loads the heavy model load into startup instead of the request path.",
      },
    ],
    challenge: {
      title: "Telling a genuine no-match apart from a weak one",
      body: [
        "The interesting failure is not retrieval that works, it is retrieval that answers when it should stay silent. Because similarity always yields a top-ranked document, without a cutoff the assistant answers every question, including the ones the documentation simply does not address, with whatever ranked first.",
        "Setting the threshold is a judgement call rather than a formula: too low and irrelevant articles slip through, too high and real questions phrased oddly get rejected. Small talk made it sharper. A greeting is not a documentation question and should not be scored against the docs at all, so greetings and vague input are handled before the search runs instead of being forced through it.",
      ],
    },
    tradeoffs: [
      {
        title: "Answers are whole documents, not tailored replies",
        body: "With no generation step, the assistant returns the matching article in full rather than the single sentence that answers the question. That is honest, cheap, and never invents anything, but it asks the reader to find the relevant line themselves. Adding a generation layer over the retrieved passage is the obvious next step, and it is exactly what would turn this from retrieval into full RAG.",
      },
      {
        title: "Sentence-split chunking will not scale past a small doc set",
        body: "With eight topics, treating a whole document as the unit works. On a real product's documentation it would not: a long article becomes one embedding that blurs several topics together and matching gets coarse. Scaling means splitting documents into smaller passages, which the current sentence-level approach does not really do.",
      },
      {
        title: "Not deployed, and the model is why",
        body: "The other projects are live; this one runs locally. The embedding model loads into memory at startup and pulls in PyTorch, which does not sit comfortably on a free host, and I chose to spend the time on the retrieval logic rather than on fighting the deployment. The repository, with a seed script and a one-command backend, is how it is meant to be run.",
      },
    ],
    learned:
      "A retrieval system's honesty lives in its threshold. The hard part was not finding the best match, since cosine similarity does that, but deciding when the best match still is not good enough to show, because that is the line between a helpful assistant and a confident wrong one.",
  },

  {
    slug: "wishlist-santa",
    name: "Wishlist Santa",
    tagline:
      "Group gift lists where the owner can see that an item is taken but never who took it. Enforced in the schema, not the UI.",
    year: "2025",
    role: "Sole developer: React front end, Flask API, data model",
    timeline: "Oct 2025",
    stack: ["React", "Flask", "SQLAlchemy", "SQLite"],
    fullStack: [
      "React",
      "Axios",
      "Lucide",
      "Python",
      "Flask",
      "Flask-SQLAlchemy",
      "Flask-CORS",
      "Werkzeug",
      "SQLite",
      "Gunicorn",
    ],
    live: "https://wishlist-santa-frontend.onrender.com",
    liveNote:
      "Hosted on free Render instances that sleep when idle. The first load, and the first login after it, can take up to a minute.",
    repo: "https://github.com/boornimavar/wishlist-santa",
    image: {
      src: "/work/wishlist.webp",
      alt: "The Wishlist Santa landing screen: the app name, the line about reserving gifts anonymously, and a combined login and register card.",
      width: 1440,
      height: 620,
    },
    tldr: [
      "Anonymity is a property of the API response, not the interface. The endpoint that lists a wish returns whether it is reserved and never by whom, so opening devtools reveals nothing.",
      "“One reserver per gift” is a unique constraint on a reservations table rather than a boolean column, which makes double-booking impossible rather than unlikely.",
      "Every mutating route checks ownership and returns 403, and the deploy taught me how cross-site session cookies actually work.",
    ],
    problem: [
      "Group gift-giving has a coordination problem that a group chat solves badly. Two people buy the same present because nobody knew it was taken. The obvious fix, a shared list where people mark what they are buying, breaks the surprise, because the person receiving the gifts can see who claimed what.",
      "So the requirement is two-sided. The list owner has to see that an item is spoken for, so they do not receive three of the same thing, and must not be able to find out who spoke for it. Everyone else needs the opposite. That makes it a privacy requirement, and the easy mistake is to solve it in the wrong place.",
    ],
    built: [
      "A React front end and a Flask API. Signed-in users create events with a date and a list of wishes. Other signed-in users browse those events and reserve individual items anonymously. Owners manage their own events and wishes, and reservers get a page of everything they have committed to.",
      "The interesting engineering is not the CRUD. It is where the anonymity guarantee lives.",
    ],
    architecture: {
      nodes: [
        { label: "React", sub: "axios, withCredentials" },
        { label: "Session cookie", sub: "SameSite=None; Secure" },
        { label: "Flask", sub: "@require_login, ownership checks" },
        { label: "SQLite", sub: "users, events, wishes, reservations" },
      ],
      caption:
        "Serialisation is the privacy boundary. A wish is returned as reserved true or false, and the reserver's identity is only ever serialised on the reserver's own endpoint.",
    },
    decisions: [
      {
        title: "Enforce anonymity in the serialiser, not the interface",
        body: "The natural approach is to fetch the reservation and have the front end hide the name when the viewer is the owner. That does not actually hide anything: the name is still in the response, and anyone can open the network tab and read it. Instead, the wish serialiser exposes reserved as a boolean derived from whether a reservation row exists, and never includes reserved_by. The identity does not leave the server on that endpoint, so there is nothing to hide in the client and no way for a later UI change to leak it.",
      },
      {
        title: "Model reservations as a table with a unique constraint",
        body: "The shortcut is a boolean reserved column on the wish. I used a separate reservations table with a unique constraint on wish_id and a foreign key to the reserving user. That makes “a wish has at most one reserver” a rule the database enforces, gives me reserved_at for free, and turns “everything I have reserved” into an ordinary query. A boolean would have needed a second column to record who, and would still have let two simultaneous requests both succeed.",
      },
      {
        title: "Check ownership on every route that changes something",
        body: "Editing or deleting an event, adding a wish, updating or deleting a wish: each one loads the record, compares its owner against the session user, and returns 403 if they differ. Reserving your own wish returns 400, and unreserving is restricted to the person who reserved it. A require_login decorator wraps every protected route so the check is written once instead of remembered fifteen times, passwords are hashed with Werkzeug's helpers, and cascade deletes mean removing an event takes its wishes and reservations with it. Guarding the UI would not substitute for any of this, because the endpoints are the API whether or not my front end is the only caller.",
      },
      {
        title: "One file, deliberately, at this size",
        body: "The Flask app is a single module holding the models, the auth decorator and every route. At eighteen endpoints that is still navigable, and splitting it early would have meant maintaining blueprint wiring for no benefit. The line I would not cross is the one where I stop being able to find a route by scrolling. At that point it becomes blueprints per resource, with the models moved out first.",
      },
    ],
    challenge: {
      title: "Authentication that worked locally and broke on deploy",
      body: [
        "Login worked perfectly on localhost and failed immediately once deployed. Register returned 201, login returned 200 with the right user, and the very next request came back 401 as though nobody had logged in.",
        "The front end and the API were on two different Render subdomains, which makes the session cookie cross-site. Browsers refuse to send a cross-site cookie unless it is explicitly marked SameSite=None and Secure, the client has to opt in with credentials on every request, and Flask-CORS has to run with supports_credentials against an explicit list of origins, because a wildcard origin is invalid once credentials are involved. The browser enforces that last rule silently, by dropping the response.",
        "It took four commits to narrow down, mostly because nothing logs an error. The server sets a cookie, the browser declines to store or return it, and the API is then correct to say 401. I learned to read that failure in the right order: check whether the cookie was stored before assuming the login logic is wrong.",
      ],
    },
    tradeoffs: [
      {
        title: "SQLite is right for the traffic and wrong for the shape",
        body: "Zero setup, one file, no service to provision, and entirely adequate for the number of people who will ever use this. It also serialises writes, so genuine concurrent use would queue behind a single writer, and a file-backed database on an ephemeral host is not durable. Because every query goes through SQLAlchemy, moving to PostgreSQL is a connection-string change and a migration rather than a rewrite, which is most of why I used an ORM.",
      },
      {
        title:
          "The application check is for the message, the constraint is for the truth",
        body: "Reserving checks whether a reservation already exists and returns a clean 400 if it does. That check is not what prevents double-booking. Two requests can both pass it before either commits, and the unique constraint is what actually stops the second one. As written, that race surfaces as an IntegrityError and a 500. Catching it and returning the same 400 as the friendly path is the change I would make first.",
      },
      {
        title: "Anonymous, but not unauditable",
        body: "Reservations store who made them, so anonymity here means not exposed through the API rather than not recorded. That is the right call, since it is what makes an unreserve safe to authorise and a reservations page possible, but it is worth being precise about. Anyone with database access can see everything. True unlinkability would mean not storing the association at all, and would cost both features.",
      },
    ],
    learned:
      "If something is not supposed to reach a particular user, the place to enforce that is where the data becomes JSON, not the component that renders it. A rule that lives in the UI is one refactor away from leaking.",
  },

  {
    slug: "workout-tracker",
    name: "Workout Tracker",
    tagline:
      "A logging app that treats a Google Sheet as its database, so the data belongs to the person who wrote it.",
    year: "2025",
    role: "Sole developer: Flask API, vanilla JS front end, Sheets integration",
    timeline: "Oct 2025",
    stack: ["Python", "Flask", "Google Sheets API", "JavaScript"],
    fullStack: [
      "Python",
      "Flask",
      "Flask-CORS",
      "gspread",
      "Google Sheets API",
      "google-auth",
      "Vanilla JavaScript",
      "Gunicorn",
    ],
    live: "https://workout-tracker-frontend.netlify.app/",
    liveNote:
      "The front end is on Netlify and the API on a free Render instance that sleeps, so loading history may take a minute the first time.",
    repo: "https://github.com/boornimavar/workout-tracker",
    image: {
      src: "/work/workout.webp",
      alt: "The Workout Tracker interface: fields for workout type, duration, intensity and notes, buttons to log a workout and load history, and a list of previously logged sessions with dates and durations.",
      width: 1440,
      height: 900,
    },
    tldr: [
      "Google Sheets is the datastore, chosen so the data lives in a file the user already owns and can filter and chart without me building any of it.",
      "The worksheet bootstraps itself. A missing tab is created with its header row, so a fresh spreadsheet works with no manual setup.",
      "The case study is mostly about the limits of that choice: full-sheet reads, an API quota, and a delete that races.",
    ],
    problem: [
      "I wanted to log workouts without installing another app, and without the log being trapped inside one. Every tracker I looked at either wanted an account and owned my history, or was a spreadsheet I had to fill in by hand on a phone, which is exactly the friction that stops people logging anything.",
      "What I actually wanted was the spreadsheet, with its sorting, filtering and charts already built, plus a form that was pleasant to use on a phone. The interesting question was whether the spreadsheet could be the database rather than an export target.",
    ],
    built: [
      "A Flask API that reads and writes a Google Sheet through a service account, and a small vanilla-JavaScript front end that logs a workout with a type, duration, intensity and notes, lists history newest-first, and deletes an entry.",
      "There is no database. The sheet is the only persistence, and the owner of that sheet is the person tracking their workouts.",
    ],
    architecture: {
      nodes: [
        { label: "Vanilla JS", sub: "form, history list" },
        { label: "Flask API", sub: "/api/workouts, /api/health" },
        { label: "gspread", sub: "service-account auth" },
        { label: "Google Sheet", sub: "one row per workout" },
      ],
      caption:
        "Credentials never reach the browser. The front end only talks to the Flask API, which holds the service-account key and is the only thing Google trusts.",
    },
    decisions: [
      {
        title: "Use the spreadsheet as the database on purpose",
        body: "This was the premise, not a shortcut. It removes an entire category of work, since there is nothing to provision, back up or migrate, and it hands the user capabilities I would otherwise have to build: sharing, revision history, pivot tables, charts. For a single-user log where the value is in owning your own data, a sheet is a better answer than Postgres, and I wanted to find out where that stops being true.",
      },
      {
        title: "Let the worksheet create itself",
        body: "Opening the tab raises WorksheetNotFound if it does not exist, so the code catches that, creates the worksheet and writes the header row. A new spreadsheet works immediately with no setup instructions. Creating the missing tab instead of reporting an error is the difference between a project someone else can run and one only I can.",
      },
      {
        title: "Generate timestamp ids, because a sheet has no primary key",
        body: "A spreadsheet row has a position, not an identity, and positions shift when rows are deleted. Writing a timestamp-based id into the first column gives every entry a stable handle for delete and lookup, instead of the front end passing a row number that may already be stale.",
      },
      {
        title: "Keep the key server-side, and expose a health check",
        body: "The browser never receives Google credentials. It talks only to the Flask API, which is the sole holder of the service-account key. A separate /api/health endpoint gives the host something cheap to hit, and gives me a way to tell “the server is asleep” apart from “the Sheets integration is broken”, which are the two failures that actually happen on free hosting.",
      },
    ],
    challenge: {
      title: "Deleting a row you identified a moment ago",
      body: [
        "Sheets has no “delete where id equals”. Deleting means finding the cell containing the id, reading its row number, then issuing a delete for that row. Two calls, with a gap in between.",
        "That gap is a real race. If anything else writes to or deletes from the sheet in between, the row number I am holding no longer points at the row I found, and I delete someone else's workout. With one user this is close to impossible, which is exactly why it is the kind of bug that ships. I could not close it properly within this design, and saying so was more useful than pretending the two calls were atomic. It is the clearest example I have of a constraint that comes from the datastore rather than from the code.",
      ],
    },
    tradeoffs: [
      {
        title: "Every read is a whole-sheet read",
        body: "Listing history calls get_all_records, which fetches every row and returns it to be reversed in Python. There is no query language, no WHERE, no LIMIT and no index, so response time grows with total history rather than with the number of entries displayed. At a workout a day for a year that is a few hundred rows and imperceptible. It is also the first thing that would need to change, and the change would be a real database.",
      },
      {
        title: "Latency and quota belong to Google, not to me",
        body: "Each write is an API call over the network, so the app is as fast as the Sheets API is on the day, and the read and write quotas are measured per minute per user. For one person logging one workout that is generous. For anything with concurrent users it is a hard ceiling that no amount of application code can raise, because the scaling limit is in the dependency rather than the design.",
      },
      {
        title: "Right for the constraint, wrong for the product it resembles",
        body: "For one person who wants to own their workout log with no server to run, this is the right architecture. As a product for other people it does not work: there is no per-user isolation, no concurrency story, and a third-party quota sits on the critical path. The same code is the right answer to the first question and the wrong answer to the second, so it mattered that I was clear about which one I was building.",
      },
    ],
    learned:
      "Choosing a datastore is a question about access patterns and ownership, not about which database is best. A spreadsheet answered the question I actually had, and I would rather know exactly which requirement breaks it than have reached for Postgres by reflex.",
  },

  {
    slug: "user-directory",
    name: "Searchable User Directory",
    tagline:
      "A people directory where search and pagination are resolved by the database, not the browser.",
    year: "2026",
    role: "Sole developer: front end, API and schema",
    timeline: "Jul 2026",
    stack: ["React", "Express", "MongoDB", "Vite"],
    fullStack: [
      "React",
      "Vite",
      "Axios",
      "Node.js",
      "Express 5",
      "MongoDB Atlas",
      "Mongoose",
      "Faker",
    ],
    live: "https://searchable-user-directory.vercel.app",
    liveNote:
      "The API runs on a free Render instance and sleeps when idle, so the first search can take up to a minute to wake it.",
    repo: "https://github.com/boornimavar/searchable-user-directory",
    image: {
      src: "/work/directory.webp",
      alt: "The directory showing a search field, a count of results, page 1 of 12, and a grid of user cards each with initials, name, email, city and country.",
      width: 1440,
      height: 1000,
    },
    tldr: [
      "Search and pagination both run in MongoDB, so the browser only ever holds ten records instead of the whole collection.",
      "A custom useDebounce hook collapses a burst of keystrokes into one request. Typing an eight-letter name costs one round trip, not eight.",
      "The Express side is split into routes, controllers and models, with an ObjectId guard that turns a would-be 500 into a 400.",
    ],
    problem: [
      "A directory looks finished long before it is correct. The easy version fetches every person once, keeps them in React state, and filters the array on each keystroke. With the 120 records I seeded, that version is indistinguishable from the right one. It is fast, the search feels instant, and nothing looks broken.",
      "It fails in two directions. The payload grows with the collection, so a page that loads instantly at 120 people takes seconds at 120,000. And filtering in the client does work on every keystroke, which becomes one HTTP request per character if you move it to the server without thinking. I wanted the version that stays correct as the data grows.",
    ],
    built: [
      "A React front end built with Vite, and an Express API backed by MongoDB Atlas. Users are listed ten per page, searchable by name or email, with a detail view for a single person.",
      "The part that matters is the contract between the two halves. The front end never receives a list it did not ask for. It sends a query, a page number and a limit, and gets back exactly that page plus the metadata it needs to draw the pagination controls.",
    ],
    architecture: {
      nodes: [
        { label: "React + Vite", sub: "debounced input, page state" },
        { label: "GET /users", sub: "?search &page &limit" },
        { label: "Express", sub: "routes → controllers" },
        { label: "MongoDB", sub: "$or regex, skip/limit" },
      ],
      caption:
        "One request per settled query. The response carries users, totalUsers, currentPage and totalPages, so the client renders pagination without a second call.",
    },
    decisions: [
      {
        title: "Filter and page in the query, not in JavaScript",
        body: "GET /users takes search, page and limit. The controller builds one Mongo filter, an $or across name and email with a case-insensitive regex, and applies skip and limit to it. The important detail is that countDocuments runs against that same filter rather than the whole collection, so totalPages describes the filtered results. Counting all documents instead is the bug that makes a search for one person still render forty page buttons.",
      },
      {
        title: "Debounce the input, and reset the page when the query changes",
        body: "A 500ms useDebounce hook fires a request when typing settles instead of on each character. That exposed a second bug. If you are on page 4 and then type a search matching one page of results, you stay on page 4 and see an empty grid. A separate effect keyed on the debounced value pushes the page back to 1, so the two pieces of state cannot disagree.",
      },
      {
        title: "Split the API into routes, controllers and models",
        body: "Three endpoints do not need architecture, but they were a cheap place to practise it. Route wiring, request handling and the schema each live in one file, so adding a sort parameter later means touching the controller and nothing else. Putting all of it in server.js is faster to write, and it is the habit that makes a codebase unpleasant right when it starts to matter.",
      },
      {
        title: "Validate the id before asking the database about it",
        body: "Passing a malformed string to findById makes Mongoose throw a CastError, which surfaces as a 500, so the API reports a server error for what was really a bad request. Checking mongoose.Types.ObjectId.isValid first returns a 400 with a clear message, and leaves 500 for cases where the server really is at fault.",
      },
    ],
    challenge: {
      title: "Two pieces of state that quietly disagreed",
      body: [
        "The interaction between search and pagination is the part I got wrong first, and it never threw an error. Search worked. Pagination worked. Used together, the grid would sometimes render empty with nothing in the console, nothing in the network tab, and a perfectly valid API response containing zero results.",
        "The cause was that page and search were separate pieces of state that were only meaningful together. Page 4 is a valid number and “anna” is a valid query, but page 4 of the results for “anna” does not exist, and nothing in the code owned that relationship. The fix is three lines. What I took from it is that when two pieces of state are only correct in combination, something has to keep them consistent, and an empty array is not the same thing as a failed request.",
        "Seeding 120 users with Faker rather than typing in three is what made this findable at all. With three records every page is page one, so an off-by-one in the skip arithmetic has nowhere to show up.",
      ],
    },
    tradeoffs: [
      {
        title: "Regex search is right here and will not scale forever",
        body: "A case-insensitive regex needs no extra infrastructure and does substring matching, which is what a directory search should do. But a contains-style regex cannot make efficient use of a standard index, so the query cost grows with the collection. Past roughly a hundred thousand documents I would move to a MongoDB text index, or Atlas Search if ranking and typo tolerance mattered. Both are more capability than this project needed, and both cost setup and a schema commitment.",
      },
      {
        title: "Offset pagination buys page numbers and gives up stability",
        body: "skip and limit produce real page numbers, which is what the interface shows and what people expect from a directory. The costs are known. The database walks and discards the skipped documents, so deep pages get slower, and if records are inserted while someone is browsing, rows can repeat or be skipped across page boundaries. Cursor pagination fixes both and cannot express “page 7 of 40”. For a browsable directory I would make the same call again.",
      },
    ],
    learned:
      "Where a feature runs is a design decision, not an implementation detail. Client-side and server-side search look the same to the person using them and are completely different underneath, and on a small dataset the wrong one looks fine.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Smaller things worth showing, but not worth a case study. Listed because
 *  a recruiter clicking through to GitHub should find these framed, and
 *  because leaving tutorial repos unframed is worse than mentioning them. */
export const alsoBuilt: {
  name: string;
  body: string;
  repo: string;
  stack: string;
}[] = [
  {
    name: "Inventory Reorder Alert",
    body: "A Python tool that reads a stock CSV and produces a prioritised restock report, flagging anything below 25% of its threshold as critical and computing a suggested reorder quantity. Written to survive real input: malformed rows and impossible quantities are skipped and reported rather than crashing the run.",
    repo: "https://github.com/boornimavar/inventory-reorder-alertt",
    stack: "Python, CSV",
  },
  {
    name: "Rails learning log",
    body: "The week-by-week notes I kept while learning Ruby and Rails during my internship at DaySpring Technologies: concepts, small exercises, and what I had misunderstood. Public because a reviewable trail of how I learn is more useful to a team than a claim that I learn quickly.",
    repo: "https://github.com/boornimavar/dayspring-technologies-rails-assessment",
    stack: "Ruby, Rails",
  },
];
