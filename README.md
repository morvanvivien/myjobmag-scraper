# How to Scrape MyJobMag: Nigeria, Kenya & Ghana Job Postings with Salaries, Contract, Experience and Closing Dates (MyJobMag API)

> **Run it now, no code: [myjobmag-jobs-scraper on the Apify Store](https://apify.com/bibian/myjobmag-jobs-scraper)** &nbsp;|&nbsp; $0.0012 per job posting ($1.20 per 1,000) &nbsp;|&nbsp; no login, no proxy to set up

MyJobMag scraper: Nigeria, Kenya & Ghana jobs with employer, state, salary, contract, experience, sector and closing date, as JSON, CSV or Excel, with no login. [MyJobMag](https://www.myjobmag.com) is one of Nigeria's busiest job boards, and the same platform runs in Kenya and Ghana. The site shows its postings as a searchable list, not as a file you can download. This guide shows how to export them as a clean dataset instead of writing a scraper: one row per posting with the employer, the state and city, the pay band as numbers with the currency (naira, shillings, cedis or dollars) when the employer published one, the contract, the work model, the experience in years, the qualification, the sector, the exact publication and closing dates and the full text. It uses a free-to-try Apify Actor, from the console or from code, with nothing to configure.

Searches this page answers: MyJobMag scraper, MyJobMag API, Nigeria job postings dataset, Nigerian salaries by role, Kenya job postings data, Ghana jobs data, how to scrape MyJobMag, remote jobs Nigeria, jobs in Lagos data, monitor new Nigerian jobs daily.

## What you get from the MyJobMag scraper

- **Search like on the site, or paste a page.** With nothing typed in, the run reads the postings of the Nigerian site's home page, as the pre-filled form does. Add keywords, one or several states or cities, a job field (51 on the site), an industry (38), a contract, a work model, a publication window, one or all three countries, or paste any list page of myjobmag.com, myjobmag.co.ke or myjobmagghana.com.
- **Pay bands as numbers.** `salaryMin` and `salaryMax` come with an ISO currency and a period (`NGN`, `month`). The site publishes a band (`₦200,000 - ₦300,000`), not an exact offer, and only on part of the postings: 13 of the 50 postings of the sample run carried one, the others have four `null` fields. Nothing is estimated.
- **Remote, hybrid or onsite from the site's own tag.** `remote` carries the tag the posting has; 27 of the 50 postings of the sample run read `onsite`, 2 `hybrid` and 21 `unknown`. `unknown` means the posting carries no tag, not that the work is on site.
- **Experience, qualification and sector as fields.** `3 - 6 years` is also `experienceYearsMin` and `experienceYearsMax`; the qualifications (`BA/BSc/HND`, `OND`, `NCE`...), the job fields and the employer's sector are separate columns.
- **Three editions, one schema.** Nigeria, Kenya and Ghana return the same fields with a country code, and `maxItems` is shared between the editions you pick.
- **A daily watch that charges only for what is new.** Tick `onlyNew` and schedule the Actor: each run delivers, and bills, only the postings no earlier run of that search delivered.
- **No contact data.** E-mail addresses, phone numbers and contact names are removed from the descriptions, and the "Method of Application" block of a posting is never collected.

Export the dataset as JSON, CSV or Excel, or read it through the Apify API. A real sample (five postings from a live run on 2 December 2026, 00:48 UTC, descriptions shortened to 300 characters, no personal data) is in [`sample-output.json`](sample-output.json).

## Output fields

The unified job fields (the same names as the other job scrapers in this series, following schema.org `JobPosting`) come first; the MyJobMag fields come after them.

| Field | What it is |
|---|---|
| `id`, `sourceId`, `source` | Stable identifier (`myjobmag.com:<posting name>`), the posting's name in its address, and the site (`myjobmag.com`, `myjobmag.co.ke` or `myjobmagghana.com`); the same from one run to the next |
| `url`, `title` | The posting's page on MyJobMag (the link to cite) and the title as published |
| `companyName`, `confidentialCompany`, `companyUrl` | The employer, `null` with `true` when it is anonymous ("a Reputable Company"), and its page on the site when it has one |
| `locationLabel`, `city`, `region`, `postalCode`, `country` | The place as the site shows it (several states joined by commas); in Nigeria the city from the site's City fact and the first state as `region`; in Kenya and Ghana the first town as `city` and `region` `null`; always `null` for the postal code; `NG`, `KE` or `GH` |
| `remote` | `remote`, `hybrid`, `onsite` or `unknown`: the site's tag, else only when the title or text says it in so many words |
| `employmentType`, `employmentTypes` | `full_time`, `part_time`, `contract` or `unknown` from the site's job type (a posting tagged both Contract and Full Time is `contract`), and every contract the posting carries |
| `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`, `salaryText` | The pay band as numbers, the ISO currency (`NGN`, `KES`, `GHS`, `USD`), `month`, `year`, `day` or `hour`, and the band as the page prints it; "Above ₦1,000,000/month" gives `salaryMin` only; all `null` when the posting shows no salary |
| `datePosted`, `validThrough` | Publication and closing dates in ISO 8601: with the time when the posting page carries it, the day alone (`2026-12-01`) otherwise; `validThrough` is `null` when the posting sets no closing date |
| `experienceLevel`, `experienceYearsMin`, `experienceYearsMax` | The experience as the site writes it (`3 - 6 years`) and as numbers |
| `industry`, `jobFields`, `skills` | The employer's sector (`Banking / Financial Services`), the function of the job (`Engineering / Technical`), and `[]` (the site lists no skills) |
| `educationLevels` | The qualifications the site lists (`BA/BSc/HND`, `OND`, `NCE`, `MBA/MSc/MA`...) |
| `locations`, `cities` | Every state (or town) and every city the posting lists |
| `applyUrl`, `applyMethod` | Where to apply: the site's relay link to the employer's own page (`external_site`), or the posting's page, where the Apply Now button is (`email` when the posting asks for a CV by e-mail, `myjobmag_form` for the site's form); the e-mail address itself is never published, and the Actor never opens the link |
| `isFeatured`, `jobId` | `true` for paid placements, and the site's numeric id of the posting |
| `searchUrl`, `scrapedAt` | The pasted page the posting came from, when there is one, and the extraction time |
| `description` | The posting as plain text, contact data removed; only with `includeDescriptions` on (default) |

With `includeDescriptions` on (default) every fact above comes from the posting's own page; off, the run reads the list only and the rows hold the title, employer, publication day and link (see the notes below).

Five real rows from the sample run:

| Title | Employer | State | Work model | Salary (NGN / month) | Posted |
|---|---|---|---|---|---|
| CAD/ CAM Engineer (CNC Woodworking & Furniture Production) | Beveledge Interior Designs | Ogun | onsite | 200,000-300,000 | 2026-12-01 |
| Software Sales Representatives (SSR) | Psychospace International Ltd | Lagos | hybrid | 150,000-200,000 | 2026-12-01 |
| Restaurant Cashier | Eatrite Food Services West Africa | Abuja | onsite | 50,000-100,000 | 2026-12-01 |
| Wastewater Treatment Operators | Nautilus Nigeria Engineering and Construction Limited | Rivers | onsite | - | 2026-12-01 |
| Line Manager | Seven Up Bottling Company | Lagos | unknown | - | 2026-12-01 |

The last two rows publish no salary band, and the last one carries no work-model tag.

## Use cases

- **Watch the Nigerian job market.** Which employers, sectors and levels are hiring in Lagos, Abuja or Port Harcourt, with the pay band when the employer publishes one.
- **Benchmark pay in naira.** The postings that publish a band give a minimum and a maximum monthly amount, so a pay report by trade, state or years of experience is one group-by.
- **Track remote and hybrid work.** Every row says `remote`, `hybrid`, `onsite` or `unknown`, and the site's work-model filter is an input.
- **Cover Nigeria, Kenya and Ghana in one dataset.** One schema, a `country` code and the site in `source`.
- **Feed a job alert or an aggregator.** A stable `id`, the publication and closing dates, the posting's page (`url`) and the employer on every row, and `onlyNew` so each scheduled run only pays for fresh postings.
- **Copy a page from the site.** Open a list on MyJobMag (a state, a job field, a keyword), copy the address bar into **Search URLs** and get exactly what the page lists.

## Input

| Field | What it does |
|---|---|
| `searchUrls` | Pages of myjobmag.com, myjobmag.co.ke or myjobmagghana.com: the home page, a place or city page (`/jobs-location/lagos`, `/jobs-city/ikeja`), a job field or industry page (`/jobs-by-field/banking`), a work type page (`/jobs-by-type/remote`), a keyword page (`/jobs-by-title/accountant`), the query of the site's own search form (`/search/jobs?q=nurse`) or one posting (`/job/<name>`). Page numbers and other query parameters are ignored. |
| `countries` | The editions the fields below search: `NG` (default), `KE`, `GH`. `maxItems` is shared between them. Pasted URLs always use the site they come from. |
| `keywords` | A job title or skill (`accountant`, `sales manager`, `nurse`). Several alternatives separated by commas (`nurse, midwife`) make one search each. The site's job-title pages match the words of the posting title. |
| `location` | A state or a city as the site names it (`Lagos`, `Abuja`, `Rivers`, `Port Harcourt`, `Ikeja`); in Kenya and Ghana a town (`Nairobi`, `Accra`). Several, separated by commas, make one search each. Empty means the whole country. |
| `category` | One of the site's 51 job fields (`banking`, `information-technology`, `medical`...) or `any`. |
| `industry` | One of the site's 38 industries (`banking-financial-services`, `oil-and-gas`, `government`...) or `any`. The site cannot combine a job field and an industry in one list: the Actor reads one and checks the other on each posting page. |
| `employmentType` | `any`, `full_time`, `part_time` or `contract`, as the site tags the posting. |
| `workMode` | `any`, `remote`, `hybrid` or `onsite`. Many postings carry no tag and are left out when you choose one. |
| `publishedWithin` | `any`, `1` (today and yesterday), `3`, `7` or `30` days. The lists are read newest first and the run stops at the first page older than the window. |
| `maxItems` | The run stops once this many postings are saved (default 50, at most 10,000), shared between the countries. |
| `onlyNew` | For scheduled runs: skip postings an earlier run of this same search already delivered. The memory is a key-value store in your own Apify account. |
| `includeDescriptions` | Open the page of every posting (one per second) to add the description, the exact times, salary, contract, work model, experience, qualification, place and sector (default on). Off, the run reads the list pages only, 18 to over 100 postings per request. |

The fields make a search of their own when you fill them in; they do not narrow a pasted URL (except `publishedWithin`). The whole-site URL pre-filled in `searchUrls` is dropped as soon as the fields ask for something narrower.

Ready-to-copy inputs. The three searches below were run on the Apify cloud on 2 December 2026 (00:49 to 00:52 UTC) with `maxItems` lowered to 10 and nothing else changed (`onlyNew` included).

A daily watch on ICT jobs in Nigeria, charged only for what is new (set it on a daily schedule; 200 is a safety cap). The test returned 8 postings, fewer than the cap of 10, because the site listed only 8 ICT postings for today and yesterday: 11 seconds, $0.0121 at the free-plan price. A second run with the same input three minutes later returned nothing and charged only the start fee ($0.0025): `onlyNew` kept the 8 postings of the first run out. The same search without `onlyNew` returned the same 8 again.

```json
{
  "category": "information-technology",
  "publishedWithin": "1",
  "onlyNew": true,
  "maxItems": 200
}
```

Accountants in Lagos. The test returned 10 postings in 19 seconds for $0.0145; 7 of them publish a pay band, from 100,000 to 500,000 naira a month, and their dates run from 11 November to 1 December:

```json
{
  "keywords": "accountant",
  "location": "Lagos",
  "maxItems": 100
}
```

A wider export: the postings of the last week in all three countries, listing fields only (title, employer, publication day and link, so it is fast). The test returned 10 postings in 5 seconds for $0.0145: 5 from Nigeria, 5 from Kenya and none from Ghana, whose edition lists only a handful of postings and had none in the last week. As with every list-only run, `remote` and `employmentType` read `unknown` and the place is `null`:

```json
{
  "countries": ["NG", "KE", "GH"],
  "publishedWithin": "7",
  "includeDescriptions": false,
  "maxItems": 1000
}
```

Exactly the postings of the site's home page (this is the pre-filled input of the Actor, and the run behind [`sample-output.json`](sample-output.json): 50 postings with descriptions, 54 seconds, $0.0625):

```json
{
  "searchUrls": ["https://www.myjobmag.com/"],
  "maxItems": 50
}
```

## Three ways to use it

### 1. Apify console, no code

1. Open [the Actor page](https://apify.com/bibian/myjobmag-jobs-scraper) and click **Try for free** (a free Apify account is enough). The form is already filled with the MyJobMag home page and 50 postings; type a keyword and a state and the run searches that instead.
2. Add keywords and a location, a job field, a contract or a work model, or paste a MyJobMag page address, then click **Start**.
3. When the run finishes, open the **Output** tab, then **Export** as CSV, Excel or JSON.
4. For a daily watch, open **Schedules**, create a daily schedule for the Actor, and tick **Only new results** with **Published within** set to today and yesterday in the input.

### 2. Apify API with JavaScript

Nothing to install: Node 18 or later has `fetch`.

```bash
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
node examples/run.js
```

```js
// Minimal example: run the myjobmag-jobs-scraper Actor on the Apify API and print five job postings.
// Usage: APIFY_TOKEN=... node run.js   (Node 18 or later, no dependency: it uses the built-in fetch)
const token = process.env.APIFY_TOKEN;
if (!token) {
    console.error('Set the APIFY_TOKEN environment variable first.');
    process.exit(1);
}

const API = 'https://api.apify.com/v2';
const ACTOR = 'bibian~myjobmag-jobs-scraper'; // the API writes owner~name
const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

// Accountant jobs in Lagos. Five postings keep this test quick and cheap: raise maxItems for a real export.
const input = {
    keywords: 'accountant',
    location: 'Lagos',
    maxItems: 5,
};

async function api(path, options = {}) {
    const response = await fetch(`${API}${path}`, { headers, ...options });
    if (!response.ok) {
        throw new Error(`Apify API answered ${response.status} for ${path}: ${(await response.text()).slice(0, 200)}`);
    }
    return response.json();
}

function describePay(job) {
    if (job.salaryMin && job.salaryMax) return `${job.salaryMin}-${job.salaryMax} ${job.salaryCurrency}/${job.salaryPeriod}`;
    if (job.salaryMin) return `from ${job.salaryMin} ${job.salaryCurrency}/${job.salaryPeriod}`;
    if (job.salaryMax) return `up to ${job.salaryMax} ${job.salaryCurrency}/${job.salaryPeriod}`;
    return 'pay not stated';
}

async function main() {
    // 1024 MB is enough for this Actor and keeps the start fee low.
    let { data: run } = await api(`/acts/${ACTOR}/runs?memory=1024`, { method: 'POST', body: JSON.stringify(input) });
    console.log(`Run ${run.id} started`);

    // The API holds each of these requests for up to 60 seconds while the run is going.
    const finished = ['SUCCEEDED', 'FAILED', 'ABORTED', 'TIMED-OUT'];
    while (!finished.includes(run.status)) {
        ({ data: run } = await api(`/actor-runs/${run.id}?waitForFinish=60`));
    }
    if (run.status !== 'SUCCEEDED') {
        throw new Error(`Run ${run.id} ended with status ${run.status}`);
    }

    const jobs = await api(`/datasets/${run.defaultDatasetId}/items?clean=true&limit=5`);
    console.log(`${jobs.length} job postings`);
    for (const job of jobs) {
        const posted = (job.datePosted ?? '').slice(0, 10) || 'date not stated';
        console.log(`${job.title} | ${job.companyName ?? 'confidential'} | ${job.locationLabel ?? 'place not stated'} | ${job.employmentType} | ${describePay(job)} | ${posted}`);
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
```

The same file is [`examples/run.js`](examples/run.js). If you prefer a client library, the official `apify-client` package does the start and the wait in one call.

### 3. Apify API with Python

```bash
pip install requests
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
python examples/run.py
```

```python
"""Minimal example: run the myjobmag-jobs-scraper Actor on the Apify API and print five job postings.

Usage: APIFY_TOKEN=... python run.py   (pip install requests)
"""
import os
import sys

import requests

token = os.environ.get("APIFY_TOKEN")
if not token:
    sys.exit("Set the APIFY_TOKEN environment variable first.")

API = "https://api.apify.com/v2"
ACTOR = "bibian~myjobmag-jobs-scraper"  # the API writes owner~name
HEADERS = {"Authorization": f"Bearer {token}"}

# Job titles can hold characters the Windows console code page cannot print: write UTF-8.
sys.stdout.reconfigure(encoding="utf-8")

# Accountant jobs in Lagos. Five postings keep this test quick and cheap: raise maxItems for a real export.
run_input = {
    "keywords": "accountant",
    "location": "Lagos",
    "maxItems": 5,
}


def api(path, **kwargs):
    response = requests.request(headers=HEADERS, url=f"{API}{path}", timeout=90, **kwargs)
    response.raise_for_status()
    return response.json()


def describe_pay(job):
    low, high = job.get("salaryMin"), job.get("salaryMax")
    unit = f"{job.get('salaryCurrency')}/{job.get('salaryPeriod')}"
    if low and high:
        return f"{low}-{high} {unit}"
    if low:
        return f"from {low} {unit}"
    if high:
        return f"up to {high} {unit}"
    return "pay not stated"


# 1024 MB is enough for this Actor and keeps the start fee low.
run = api(f"/acts/{ACTOR}/runs?memory=1024", method="POST", json=run_input)["data"]
print(f"Run {run['id']} started")

# The API holds each of these requests for up to 60 seconds while the run is going.
while run["status"] not in ("SUCCEEDED", "FAILED", "ABORTED", "TIMED-OUT"):
    run = api(f"/actor-runs/{run['id']}?waitForFinish=60", method="GET")["data"]
if run["status"] != "SUCCEEDED":
    sys.exit(f"Run {run['id']} ended with status {run['status']}")

jobs = api(f"/datasets/{run['defaultDatasetId']}/items?clean=true&limit=5", method="GET")
print(f"{len(jobs)} job postings")
for job in jobs:
    posted = (job.get("datePosted") or "")[:10] or "date not stated"
    print(f"{job['title']} | {job.get('companyName') or 'confidential'} | {job.get('locationLabel') or 'place not stated'} | {job.get('employmentType')} | {describe_pay(job)} | {posted}")
```

The same file is [`examples/run.py`](examples/run.py). Never put your token in the code: read it from the `APIFY_TOKEN` environment variable as above. On Windows, the file switches the console output to UTF-8, because job titles can hold characters the default code page cannot print.

## Pricing

Pay per result: **$0.0012 per job posting** ($1.20 per 1,000 postings), plus a start fee of $0.0025 per GB of run memory, with no monthly subscription. These are the free-plan prices; the higher paid Apify plans get lower ones (the price list the API returned goes down to $0.00096 per posting, $0.96 per 1,000, and $0.002 per GB; the Store page shows the one for your plan). A run that saves 100 postings costs about $0.12 plus the start fee. The Actor's default memory is 4 GB, which counts four start events ($0.01) when you start it from the console without changing it; the API examples above ask for 1 GB, one start event, and the test runs used 76 MB at most. Apify's free plan includes monthly credits, enough to try it. Prices are those the Apify API returned when this guide was written (2 December 2026); the [Store page](https://apify.com/bibian/myjobmag-jobs-scraper) is the reference.

## Limits and honest notes

- **Paid placements come first.** MyJobMag puts "Featured" postings at the top of every list, whatever their age. They are real results of your search and are kept: 42 of the 50 postings of the pre-filled run carry `isFeatured: true`. Use `publishedWithin` to drop the old ones.
- **Speed.** The pre-filled run (50 postings with descriptions) took 54 seconds: one posting page per second. Without descriptions the site serves 18 to over 100 postings per request: 10 postings took 5 seconds in the test above. A filter on place, job field, industry, contract or work model opens the posting pages anyway, with descriptions on or off, because the site's lists carry only the title, employer, day and link.
- **The lists go back about three months.** The site's lists stop at page 408, which reached back to 31 August 2026 when the Actor was last checked; older postings are not reachable from a list.
- **Salary is published on a minority of postings.** 13 of the 50 postings of the pre-filled run, 7 of 10 in the Lagos accountant search, none of the 8 ICT postings. It is a band, never an exact offer.
- **`remote` is a tag, not a reading of the text.** 21 of the 50 postings of the pre-filled run read `unknown`.
- **`datePosted` has the time when the posting page carries it** (49 of the 50 postings of the pre-filled run) and the day alone otherwise; with descriptions off it is always the day shown on the list.
- **Kenya and Ghana are smaller editions.** A Kenya-only run (`maxItems` 5) returned 5 postings from Nairobi, Homa Bay and Kericho; a Ghana-only run returned the 2 postings the site listed on 2 December 2026, published on 30 October and 2 November. In both editions `city` is the first town and `region` is `null`, and a Ghana `locationLabel` can list dozens of towns.
- **Keyword pages match the posting title,** not the whole text: search `accountant` and you get accountant titles. Use a place or a job field for the rest. A pasted `?page=2` or `?q=` is ignored (the site's robots.txt keeps query strings out): the Actor pages the lists by their own paths and turns a search-form query into the site's keyword page.
- **The employer name is the poster's own.** It is `null` when the posting is anonymous, and it can be a person's name when an individual posts a vacancy: the Actor does not filter those.
- **Contact data is removed on a best-effort basis.** E-mail addresses, phone numbers and contact names are removed from descriptions, and the application block is never collected. The five rows of the sample were checked by hand and by pattern, and hold none.
- **Credit.** MyJobMag is a site of its own operator. The `url` field is the link to the posting on the site.
- **Polite by design.** At most one request per second, only the public list and posting pages that robots.txt allows, and the Actor stops at the last page of a list. `applyUrl` is published as data and never requested.
- This is an unofficial tool, not affiliated with MyJobMag. Check the rules that apply to your use of the data, for example data protection law.

## FAQ

**Do I need an account, cookies or a proxy for MyJobMag?**
No. The Actor reads publicly visible pages, and a plain request reaches them.

**Which sites are covered?**
myjobmag.com (Nigeria), myjobmag.co.ke (Kenya) and myjobmagghana.com (Ghana). Other editions of the platform are not included.

**Can I paste a search from the site?**
Yes: the home page, a place or city page, a job field or industry page, a work type page, a keyword page, or one posting. Page numbers and query strings are ignored.

**How do I get only new postings every day?**
Set `publishedWithin` to `1`, tick `onlyNew` and schedule the Actor daily. Each run delivers, and charges, only what no earlier run of the same search already delivered.

**Why is the salary empty?**
Most postings show none: the site prints a band only when the employer chose to. The Actor reports what the posting states and nothing else.

**Why are `remote`, `employmentType` and the place empty on some rows?**
A run with `includeDescriptions` off reads the list only, which has no place, contract or work model. Leave it on (default) for those fields.

**Can I export to Excel or a database?**
Yes: JSON, CSV, Excel and XML downloads, the Apify API, or integrations such as Google Sheets, webhooks and Zapier.

## Related Actors

- [Jobberman Scraper: Nigeria & Africa Job Postings](https://apify.com/bibian/jobberman-jobs-scraper): the other big Nigerian job board, in the same one-schema approach.
- [Remote Jobs Worldwide Scraper: 8 Job Boards](https://apify.com/bibian/remote-jobs-worldwide-scraper): remote postings from several boards in one run.
- [Europe Jobs Scraper: 15 Boards, 10 Countries](https://apify.com/bibian/europe-jobs-scraper): several European boards in one run.

## Feedback

Need another board, filter or field? Open an issue in the Issues tab of the Actor on Apify and say what you need: requests are read, and the most asked ones are built next.
