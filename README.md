# Lost and Found

A web app where students report lost and found items on campus and claim what belongs to them.

This is our Software Process Improvement (SPI) course project. The main goal is to improve how we work in two phases, **requirements** and **coding**. The app is what we build while doing it.

**Next deadline: Baseline Report, Thursday 31 December.**

**Log your work here: [Baseline Log](https://docs.google.com/spreadsheets/d/1EiPGz81Grs_c89jZveuHS0NRSAnZVdgDWcP_XAHFbO8/edit?usp=sharing)**. Fill in the tab with your name. For step-by-step help, read [How to fill in the Baseline Log](docs/how-to-fill-baseline-log.md).

## The most important rule this week

Work the way you **normally** do. We are measuring our real starting point, so:

- Do not use new checklists or extra review steps yet.
- Do not write each other's requirements or fix each other's code.
- Record real numbers. Bad results are fine.

## Who does what

| Member | Branch | Write requirements for | Small coding task | Partner |
| --- | --- | --- | --- | --- |
| Suraphel | `suraphel` | Register, log in, log out, profile | Register form | Nebeyu |
| Amen | `amen` | "My reports" and "My claims" | "My reports" list | Gelila |
| Mahlet | `mahlet` | Search by category, place and date | Search by category | Matan |
| Gelila | `gelila` | Submit a claim with proof; approve or reject it | Submit-claim form | Amen |
| Matan | `matan` | Post, edit and close a found-item report | Post-found-item form | Mahlet |
| Nebeyu | `nebeyu` | Post, edit and close a lost-item report | Post-lost-item form | Suraphel |

Write requirements for everything in your column, but code **only** your small task this week.

## Day by day

### Monday 28 December (today)

- [ ] Accept the GitHub invitation and create your branch (see below).
- [ ] Install Node.js (the LTS version) and check that the starter project runs on your computer.
- [ ] Read the shared field names below. Raise any problem tonight.
- [ ] Write your requirements in `docs/yourname-requirements.md`.
- [ ] Push your requirements **before you start coding**.
- [ ] Open the Baseline Log, go to the tab with your name, and fill in your requirements numbers and your **planned hours**.

### Tuesday 29 December

- [ ] Code your small task. Use made-up sample data if you need something that is not built yet.
- [ ] Push your code by tonight, even if the task is not finished.
- [ ] In the Baseline Log, fill in your actual hours, lines of code and dates.

### Wednesday 30 December

- [ ] Check your partner's requirements and test their code. Send them the list of problems.
- [ ] Fix the problems found in **your own** work, then push again.
- [ ] In the Baseline Log, list each defect and the hours it took to fix.
- [ ] Matan merges the branches into `main` one at a time.
- [ ] Meet as a team: put all numbers in the Baseline Report and do the 5 Whys.

### Thursday 31 December

- [ ] Gelila and Mahlet check the totals and submit the Baseline Report.

## GitHub steps

### First time only

Use your own name from the Branch column.

```bash
git clone https://github.com/SuraNega/lost-and-found.git
cd lost-and-found
git checkout -b yourname
```

### Each time you push

```bash
git add .
git commit -m "Say what you did"
git push -u origin yourname
```

### Get the latest starter project from main

Commit your own work first.

```bash
git fetch
git merge origin/main
```

### Check your partner's work on Wednesday

Commit and push your own work first.

```bash
git fetch
git checkout partnername
git pull
```

To go back to your own branch: `git checkout yourname`

### Rules

- Never code directly on `main`.
- Never push passwords, keys or `.env` files.
- Commit your first version before your partner tests it. Commit fixes separately.

## Baseline Log

All numbers go in one online sheet: **[Lost and Found - Baseline Log](https://docs.google.com/spreadsheets/d/1EiPGz81Grs_c89jZveuHS0NRSAnZVdgDWcP_XAHFbO8/edit?usp=sharing)**

Read the guide first: **[How to fill in the Baseline Log](docs/how-to-fill-baseline-log.md)**. It explains every cell, day by day.

- The **Sample** tab shows a finished example. Its numbers are invented, so do not copy them.
- Fill in the yellow cells in **your own** tab only. The grey cells calculate by themselves.
- Enter your planned hours before coding, and never change them afterwards.
- **Team results** adds everything up for the Baseline Report. Do not type in it.

## How to count

- **Hours:** working time only, without breaks. For example, 1 hour 30 minutes is 1.5.
- **Requirement defect:** a requirement that is missing, unclear, conflicts with another, or cannot be tested.
- **Code defect:** the code fails, gives a wrong result, or does not do what the requirement says.
- **Rework:** time spent fixing something after you handed it over.
- **Lines of code:** do not count blank lines, comments, libraries, generated code or the starter project.

## Technology

- **Language:** JavaScript
- **Frontend:** React with Vite, in the `client` folder
- **Backend:** Node.js with Express, in the `server` folder
- **Database:** not needed this week. Use made-up sample data. We choose the database at the TSP launch (1-2 January).

### Run the project

You need two terminals, both opened in the project folder.

Frontend:

```bash
cd client
npm install
npm run dev
```

Backend:

```bash
cd server
npm install
npm run dev
```

Run `npm install` the first time, and again if someone adds a package. Open the address the frontend terminal shows, usually `http://localhost:5173`.

You need Node.js 22.12 or newer. To check that both parts work together, open `http://localhost:5173/api/health`. It should show `{"status":"ok"}`.

### Where your code goes

Work only inside your own module folders. This keeps merging simple.

| Member | Frontend folder | Backend folder |
| --- | --- | --- |
| Suraphel | `client/src/modules/users` | `server/src/modules/users` |
| Amen | `client/src/modules/dashboards` | `server/src/modules/dashboards` |
| Mahlet | `client/src/modules/search` | `server/src/modules/search` |
| Gelila | `client/src/modules/claims` | `server/src/modules/claims` |
| Matan | `client/src/modules/found-items` | `server/src/modules/found-items` |
| Nebeyu | `client/src/modules/lost-items` | `server/src/modules/lost-items` |

Each frontend folder has an `index.jsx` page that is already linked in the menu. Replace its placeholder text with your work. This week, a working page with sample data is enough; use the backend folder only if your task needs it.

### Shared field names

Use exactly these names so our modules fit together later.

| Data | Fields |
| --- | --- |
| User | `id`, `name`, `email`, `role` |
| Lost or found item | `id`, `type` (`lost` or `found`), `title`, `category`, `description`, `location`, `dateFound`, `createdAt`, `status`, `userId` |
| Claim | `id`, `itemId`, `userId`, `proof`, `status` |

`dateFound` is the actual date the item was lost or found, entered by the reporter depending on the report type. `createdAt` is the date and time the report was submitted, generated automatically by the system as an ISO timestamp.

## Team roles

| Member | Role |
| --- | --- |
| Suraphel Nega | Team Leader |
| Amen Segni | Development Manager |
| Mahlet Addisu | Planning Manager |
| Gelila Fassil | Quality / Process Manager |
| Matan Workneh | Support Manager |
| Nebeyu Essayas | Test Manager |
