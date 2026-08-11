/**
 * Case-study content. Every technical claim here is traceable to a specific
 * line in the linked repository — no invented metrics, no invented features.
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
  repo: string;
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
    slug: "user-directory",
    name: "Searchable User Directory",
    tagline:
      "A people directory where search and pagination are resolved by the database, not the browser.",
    year: "2026",
    role: "Sole developer — front end, API and schema",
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
      "The API is on a free Render instance and sleeps when idle — the first search can take up to a minute to wake it.",
    repo: "https://github.com/boornimavar/searchable-user-directory",
    image: {
      src: "/work/directory.png",
      alt: "The directory showing a search field, a count of results, page 1 of 12, and a grid of user cards each with initials, name, email, city and country.",
      width: 1440,
      height: 1000,
    },
    tldr: [
      "Search and pagination both run in MongoDB, so the browser only ever holds ten records instead of the whole collection.",
      "A custom useDebounce hook collapses a burst of keystrokes into one request — typing an eight-letter name costs one round trip, not eight.",
      "The Express side is split into routes, controllers and models, with an ObjectId guard that turns a would-be 500 into an honest 400.",
    ],
    problem: [
      "A directory is one of those features that looks finished long before it is correct. The straightforward version fetches every person once, keeps them in React state, and filters the array on each keystroke. With the 120 records I seeded, that version is indistinguishable from the right one — it is fast, the search feels instant, and nothing appears broken.",
      "It breaks in two directions at once. The payload grows with the collection, so the page that loads instantly at 120 people takes seconds at 120,000 and eventually fails on a phone. And filtering in the client means every keystroke does work — which, if you move that filtering to the server without thinking, becomes one HTTP request per character. I wanted the version that stays correct as the data grows, and to understand what it costs.",
    ],
    built: [
      "A full-stack directory: a React front end built with Vite, and an Express API backed by MongoDB Atlas. Users are listed ten per page, searchable by name or email, with a detail view for a single person.",
      "The important part is the contract between the two halves. The front end never receives a list it did not ask for — it sends a query, a page number and a limit, and receives exactly that page plus the metadata it needs to render pagination controls.",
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
        body: "GET /users accepts search, page and limit. The controller builds a single Mongo filter — an $or across name and email with a case-insensitive regex — and applies skip and limit to it. Crucially, countDocuments runs against that same filter rather than the whole collection, so totalPages describes the filtered result set. Counting all documents instead is the bug that makes a search for one person still render forty page buttons.",
      },
      {
        title: "Debounce the input, and reset the page when the query changes",
        body: "A 500ms useDebounce hook means a request fires when typing settles rather than on each character. That exposed a second, subtler bug: if you are on page 4 and then type a search that matches one page of results, you stay on page 4 and see an empty grid. A separate effect keyed on the debounced value pushes the page back to 1, so the two pieces of state can never disagree.",
      },
      {
        title: "Split the API into routes, controllers and models",
        body: "Three endpoints do not need architecture, but they were the cheapest place to practise it. Route wiring, request handling and the schema each live in one file, so adding a sort parameter later means touching the controller and nothing else. The alternative — everything in server.js — is faster to write and the exact habit that makes a codebase unpleasant at the point it starts to matter.",
      },
      {
        title: "Validate the id before asking the database about it",
        body: "Passing a malformed string to findById makes Mongoose throw a CastError, which surfaces as a 500 — the API blaming itself for a bad request. Checking mongoose.Types.ObjectId.isValid first returns a 400 with a clear message, and reserves 500 for cases where the server really is at fault.",
      },
      {
        title: "Seed realistically before trusting the UI",
        body: "I generated 120 users with Faker rather than typing in three. Pagination with three records is theatre: every page is page one, and off-by-one errors in skip arithmetic have nowhere to show themselves. Twelve real pages made the boundaries visible.",
      },
    ],
    challenge: {
      title: "The two pieces of state that quietly disagreed",
      body: [
        "The interaction between search and pagination was the part I got wrong first, and it is the kind of bug that never throws. Search worked. Pagination worked. Used together, the grid would sometimes render empty with no error anywhere — in the console, in the network tab, or in the API response, which was a perfectly valid page of zero results.",
        "The cause was that page and search were independent pieces of state that were only meaningful together. Page 4 is a valid number and “anna” is a valid query, but page 4 of the results for “anna” does not exist. Nothing in the code owned that relationship.",
        "The fix is three lines. What I took from it is longer: when two pieces of state are only correct in combination, something has to be responsible for keeping them consistent, and a request that returns an empty array is not the same thing as a request that failed.",
      ],
    },
    tradeoffs: [
      {
        title: "Regex search is right here and will not scale forever",
        body: "A case-insensitive regex needs no extra infrastructure and handles substring matching, which is what a directory search should do. But a contains-style regex cannot make efficient use of a standard index, so the query cost grows with the collection. Past roughly a hundred thousand documents I would move to a MongoDB text index, or Atlas Search if ranking and typo tolerance mattered — both of which are more capability than this project needed, at the cost of setup and a schema commitment.",
      },
      {
        title: "Offset pagination buys page numbers and gives up stability",
        body: "skip and limit produce real page numbers, which is what the interface shows and what people expect from a directory. The costs are known: the database walks and discards the skipped documents, so deep pages get slower, and if records are inserted while someone is browsing, rows can repeat or be skipped across page boundaries. Cursor pagination fixes both and cannot express “page 7 of 40”. For a browsable directory I would make the same call again.",
      },
    ],
    learned:
      "Deciding where a feature executes is a design decision, not an implementation detail. Client-side and server-side search are the same feature to the person using it and completely different systems underneath, and the version that looks identical on a small dataset is the one that fails later.",
  },

  {
    slug: "wishlist-santa",
    name: "Wishlist Santa",
    tagline:
      "Group gift lists where the owner can see an item is taken but never who took it — enforced in the schema, not the UI.",
    year: "2025",
    role: "Sole developer — React front end, Flask API, data model",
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
      "Hosted on free Render instances that sleep when idle — the first load, and the first login after it, can take up to a minute.",
    repo: "https://github.com/boornimavar/wishlist-santa",
    image: {
      src: "/work/wishlist.png",
      alt: "The Wishlist Santa landing screen: the app name, the line about reserving gifts anonymously, and a combined login and register card.",
      width: 1440,
      height: 620,
    },
    tldr: [
      "Anonymity is a property of the API response, not of the interface — the endpoint that lists a wish returns whether it is reserved and never by whom, so opening devtools reveals nothing.",
      "“One reserver per gift” is a unique constraint on a reservations table rather than a boolean column, which makes double-booking impossible rather than unlikely.",
      "Every mutating route checks ownership and returns 403, and the deploy taught me how cross-site session cookies actually work.",
    ],
    problem: [
      "Group gift-giving has a coordination problem that a group chat solves badly. Two people buy the same present because nobody knew it was taken. The obvious fix — a shared list where people mark what they are buying — breaks the surprise, because the person receiving the gifts can see who claimed what.",
      "So the requirement is genuinely two-sided and slightly awkward: the list owner must be able to see that an item is spoken for, so they do not receive three of the same thing, and must not be able to find out who spoke for it. Everyone else needs the opposite — they need to know what is already claimed so they do not duplicate it.",
      "That is a privacy requirement, and privacy requirements have a way of being implemented in the wrong layer.",
    ],
    built: [
      "A React front end and a Flask API. Signed-in users create events with a date and a list of wishes; other signed-in users browse those events and reserve individual items anonymously. Owners manage their own events and wishes; reservers get a page of everything they have committed to.",
      "The interesting engineering is not in the CRUD, it is in where the anonymity guarantee lives.",
    ],
    architecture: {
      nodes: [
        { label: "React", sub: "axios, withCredentials" },
        { label: "Session cookie", sub: "SameSite=None; Secure" },
        { label: "Flask", sub: "@require_login, ownership checks" },
        { label: "SQLite", sub: "users, events, wishes, reservations" },
      ],
      caption:
        "Serialisation is the privacy boundary: a wish is returned as reserved true or false, and the reserver's identity is only ever serialised on the reserver's own endpoint.",
    },
    decisions: [
      {
        title: "Enforce anonymity in the serialiser, not the interface",
        body: "The natural approach is to fetch the reservation and have the front end hide the name when the viewer is the owner. That is not privacy, it is a hidden div — anyone can open the network tab. Instead, the wish serialiser exposes reserved as a boolean derived from whether a reservation row exists, and never includes reserved_by. The identity does not leave the server on that endpoint, so there is nothing to hide in the client and no way for a UI change to leak it later.",
      },
      {
        title: "Model reservations as a table with a unique constraint",
        body: "The shortcut is a boolean reserved column on the wish. I used a separate reservations table with a unique constraint on wish_id and a foreign key to the reserving user. That makes “a wish has at most one reserver” a rule the database enforces, gets me reserved_at for free, and turns “everything I have reserved” into an ordinary query instead of a scan. A boolean would have needed a second column to record who, and would still have allowed two simultaneous requests to both succeed.",
      },
      {
        title: "Check ownership on every route that changes something",
        body: "Editing or deleting an event, adding a wish, updating or deleting a wish: each loads the record, compares its owner against the session user, and returns 403 if they differ. Reserving your own wish returns 400, and unreserving is restricted to the person who reserved it. Guarding the UI is not a substitute — the endpoints are the API whether or not my front end is the only caller.",
      },
      {
        title: "Sessions and hashing from the standard library, not by hand",
        body: "Passwords are hashed with Werkzeug's helpers, authentication state is a server-side session, and a require_login decorator wraps every protected route so the check is written once rather than remembered fifteen times. Cascade deletes mean removing an event takes its wishes and their reservations with it instead of leaving orphaned rows.",
      },
      {
        title: "One file, deliberately, at this size",
        body: "The Flask app is a single module holding models, the auth decorator and every route. At around twenty endpoints that is still navigable, and splitting it early would have meant maintaining blueprint wiring for no benefit. The line I would not have crossed is the one where I stop being able to find a route by scrolling — blueprints per resource, with the models moved out first.",
      },
    ],
    challenge: {
      title: "Authentication that worked locally and broke on deploy",
      body: [
        "Login worked perfectly on localhost and failed immediately once deployed. Register returned 201, login returned 200 with the right user, and then the very next request came back 401 as though nobody had logged in.",
        "The cause was that the front end and the API were on two different Render subdomains, which makes the session cookie cross-site. Browsers refuse to send a cross-site cookie unless it is explicitly marked SameSite=None and Secure, the client has to opt in with credentials on every request, and Flask-CORS has to run with supports_credentials against an explicit list of origins — a wildcard origin is invalid once credentials are involved, which is a rule the browser enforces silently by dropping the response.",
        "It took four commits to narrow down, partly because nothing logs an error: the server sets a cookie, the browser declines to store or return it, and the API is then correct to say 401. I learned to read that failure in the right order — check whether the cookie was stored before assuming the login logic is wrong.",
      ],
    },
    tradeoffs: [
      {
        title: "SQLite is right for the traffic and wrong for the shape",
        body: "Zero setup, one file, no service to provision, and entirely adequate for the number of people who will ever use this. It also serialises writes, so genuine concurrent use would queue behind a single writer, and a file-backed database on an ephemeral host is not durable. Because every query goes through SQLAlchemy, moving to PostgreSQL is a connection-string change and a migration rather than a rewrite — which is most of why I used an ORM.",
      },
      {
        title: "The application check is for the message, the constraint is for the truth",
        body: "Reserving checks whether a reservation already exists and returns a clean 400 if it does. That check is not what prevents double-booking — two requests can both pass it before either commits, and the unique constraint is what actually stops the second one. As written, that race surfaces as an IntegrityError and a 500. Catching it and returning the same 400 as the friendly path would make the rare case indistinguishable from the common one, and it is the change I would make first.",
      },
      {
        title: "Anonymous, but not unauditable",
        body: "Reservations store who made them, so anonymity here means “not exposed through the API”, not “not recorded”. That is the right call — it is what makes an unreserve safe to authorise and a reservations page possible — but it is worth being precise about: a person with database access can see everything. True unlinkability would mean not storing the association at all, and would cost both features.",
      },
    ],
    learned:
      "Privacy is a schema and serialisation decision. If a fact is not supposed to reach a particular user, the durable place to enforce that is the boundary where data becomes JSON — not the component that renders it, which is one refactor away from leaking.",
  },

  {
    slug: "workout-tracker",
    name: "Workout Tracker",
    tagline:
      "A logging app that treats a Google Sheet as its database, so the data belongs to the person who wrote it.",
    year: "2025",
    role: "Sole developer — Flask API, vanilla JS front end, Sheets integration",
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
      "The front end is on Netlify and the API on a free Render instance that sleeps — loading history may take a minute the first time.",
    repo: "https://github.com/boornimavar/workout-tracker",
    image: {
      src: "/work/workout.png",
      alt: "The Workout Tracker interface: fields for workout type, duration, intensity and notes, buttons to log a workout and load history, and a list of previously logged sessions with dates and durations.",
      width: 1440,
      height: 900,
    },
    tldr: [
      "Google Sheets is the datastore, chosen so the data lives in a file the user already owns and can filter and chart without me building any of that.",
      "The worksheet bootstraps itself — a missing tab is created with its header row, so a fresh spreadsheet works with no manual setup.",
      "The case study is mostly about the limits of that choice: full-sheet reads, an API quota, and a delete that races.",
    ],
    problem: [
      "I wanted to log workouts without installing another app, and without the log being trapped inside one. Every tracker I looked at either wanted an account and owned my history, or was a spreadsheet I had to fill in by hand on a phone, which is exactly the friction that stops people logging anything.",
      "What I actually wanted was the spreadsheet — with its sorting, filtering and charts already built — plus a form that was pleasant to use on a phone. The interesting question was whether the spreadsheet could be the database rather than an export target.",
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
        "Credentials never reach the browser. The front end only ever talks to the Flask API, which holds the service-account key and is the only thing Google trusts.",
    },
    decisions: [
      {
        title: "Use the spreadsheet as the database on purpose",
        body: "This was the premise, not a shortcut. It removes an entire category of work — nothing to provision, back up or migrate — and it hands the user capabilities I would otherwise have to build: sharing, revision history, pivot tables, charts. For a single-user log where the value is in the person owning their data, a sheet is a better answer than Postgres, and I wanted to find out where that stops being true.",
      },
      {
        title: "Let the worksheet create itself",
        body: "Opening the tab raises WorksheetNotFound if it does not exist, so the code catches that, creates the worksheet and writes the header row. A new spreadsheet therefore works immediately with no setup instructions. Treating a missing resource as a state to reconcile rather than an error to report is the difference between a project someone else can run and one only I can.",
      },
      {
        title: "Generate timestamp ids because a sheet has no primary key",
        body: "A spreadsheet row has a position, not an identity, and positions shift when rows are deleted. Writing a timestamp-based id into the first column gives every entry a stable handle that delete and lookup can search for, instead of the front end passing a row number that may already be stale.",
      },
      {
        title: "Keep the service-account key server-side, and expose a health check",
        body: "The browser never receives Google credentials — it talks only to the Flask API, which is the sole holder of the key. A separate /api/health endpoint gives the host something cheap to hit and gives me a way to distinguish “the server is asleep” from “the Sheets integration is broken”, which are the two failures that actually happen on free hosting.",
      },
    ],
    challenge: {
      title: "Deleting a row you identified a moment ago",
      body: [
        "Sheets has no “delete where id equals”. Deleting means finding the cell containing the id, reading its row number, then issuing a delete for that row — two calls with a gap in between.",
        "That gap is a real race. If anything else writes to or deletes from the sheet in between, the row number I am holding no longer points at the row I found, and I delete someone else's workout. With one user this is close to impossible, which is exactly why it is the kind of bug that ships.",
        "I could not close it properly within this design, and naming that honestly was more useful than pretending the two calls were atomic. It is the clearest example I have of a constraint that comes from the datastore rather than from the code.",
      ],
    },
    tradeoffs: [
      {
        title: "Every read is a whole-sheet read",
        body: "Listing history calls get_all_records, which fetches every row and returns it to be reversed in Python. There is no query language, no WHERE, no LIMIT and no index, so response time grows with total history rather than with the number of entries displayed. At a workout a day for a year that is a few hundred rows and imperceptible; it is also the first thing that would need to change, and the change would be a real database.",
      },
      {
        title: "Latency and quota belong to Google, not to me",
        body: "Each write is an API call over the network, so the app is as fast as the Sheets API on the day, and per-user read and write quotas are measured per minute. For one person logging one workout that is generous. For anything with concurrent users it is a hard ceiling that no amount of application code can raise — the scaling limit is in the dependency, not the design.",
      },
      {
        title: "Right for the constraint, wrong for the product it resembles",
        body: "Judged as “one person wants to own their workout log and I want zero operational cost”, this is the correct architecture. Judged as “a workout tracking product”, it is unshippable: no per-user isolation, no concurrency story, and a third-party quota on the critical path. The same code is a good decision and a bad decision depending on which of those it is trying to be, and being clear about which one I was building is the part I would carry into a team.",
      },
    ],
    learned:
      "Picking a datastore is a question about access patterns and ownership, not about which database is best. A spreadsheet was the right answer to the question I actually had, and knowing precisely which requirement would invalidate it is more useful than having reached for Postgres by reflex.",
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
    body: "The week-by-week notes I kept while learning Ruby and Rails during my internship at DaySpring Technologies — concepts, small exercises and what I had misunderstood. Public because a reviewable trail of how I learn is more useful to a team than a claim that I learn quickly.",
    repo: "https://github.com/boornimavar/dayspring-technologies-rails-assessment",
    stack: "Ruby, Rails",
  },
];
