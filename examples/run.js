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
