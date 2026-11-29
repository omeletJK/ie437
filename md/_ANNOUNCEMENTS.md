---
# ============================================================
# md/_ANNOUNCEMENTS.md — the notices on the landing page.
#
# One entry per `## ` heading, in this shape:
#
#     ## 2026-09-01 · The title students read
#     {pin}                <- optional: hold it at the top, never expires
#     {feature}            <- also show this short notice before the course introduction
#     The body. Ordinary markdown — **bold**, [links](https://…), lists.
#
# Newest first is automatic, so add entries anywhere. Anything posted in
# the last 14 days is badged "new" on its own. Then:
#
#     node site.mjs        rebuild just the landing page (a second)
#
# Delete the example below when the first real notice goes up.
# ============================================================
---

## 2026-11-29 · [Final Project](final-project/)
{pin}
{feature}

Build one optimisation service for two customers. Start with the Python 3.12 cutting-stock lab in the brief. **Due at the end of Mon 21 Dec (Tue 22 Dec, 00:00 KST).**

[View project brief →](final-project/)

## 2026-11-29 · Final project FAQ — six things the OCP runtime insists on

We built a small project end to end with the public OCP revision the brief pins, exactly as a
team would: a domain, the server package, the local HTTP server and a two-customer app. Everything
in the brief works, and most of the time went into the six points below. Read them before stage 3.

**1. `effective_configuration` must echo the request.** The runtime merges your
`configuration_defaults` into the request before it calls your connector, and it requires the
`effective_configuration` you return to be *exactly* that merged object. Returning anything else
ends the job as `failed` with `EFFECTIVE_CONFIGURATION_DRIFT`. The brief asks you to report the
settings actually applied: put those in the **result** (for example `site_limit_applied`), not in
`effective_configuration`.

**2. `ocp_describe` needs a `section`.** Call it with `section` set to one of `api`, `input`,
`objectives`, `constraints`, `metrics`, `interpretation`, and so on; `item_id` is optional
(`section: "api", item_id: "contract"` returns the API identity your app should compare against
its expected version). A call without `section` is rejected by the tool's schema.

**3. The result schema is enforced, strictly.** A returned plan is validated against your
`result` schema before it is stored. With `additionalProperties: false` every extra key is an
error, and a value that may be absent needs an explicit `["integer", "null"]` type. A mismatch
ends the job as `failed` with `RESULT_SCHEMA_INVALID`, so test one real submission after every
schema edit.

**4. Extra Python packages go in `content/python-dependencies.json`.** Declare them there
(`{"schema": "ocp-python-dependencies/v1", "requires": ["scipy>=1.13,<2"]}`) and run
`python -m ocp_runtime.authoring init` again so that `server/pyproject.toml` lists them. If you
edit `server/content/` in place instead, add the dependency to `server/pyproject.toml` yourself,
or Render's build will install a server that cannot import your solver.

**5. `python3.12 -m venv` can fail on a Python installed by uv.** The error mentions
`ensurepip`. Create the environment with `uv venv --python 3.12 --seed .venv` instead and
continue with the same commands; the build script only needs an active Python 3.12 with pip.

**6. Three outcomes, three places.** An *invalid* request is rejected by `ocp_validate` or
`ocp_submit` with `SCHEMA_INVALID` and a JSON pointer to the field, and no job ID is issued.
A *valid but infeasible* problem is a job that ends with `solution_status: "infeasible"`,
`result: null` and a `proof` that says why. A solve that *ran out of time* is `unknown`, not
`infeasible`. The instructor tests all three; make the difference visible in your app as well.

One more thing to know while you test on a free Render service: it sleeps after about fifteen
minutes and loses its job records when it restarts, so a job ID from yesterday may not reopen.
The teaching team handles persistence for grading; for your own tests, keep the state directory
when you restart a local server and the same IDs reopen.

## 2026-10-19 · Midterm project is out — due Mon 2 Nov, 10:00
{pin}

The midterm (30% of the grade) is a **two-week individual take-home project**, in the form of
Assignment 1: a problem definition, the code behind it, an interactive demonstration and a
proposal. A nationwide convenience-store chain must decide how many distribution centres to run
and where. You formulate the daily routing of one centre as the lower level, connect it to the
upper-level decision on the number and location of centres, search under an evaluation budget,
and say explicitly how you balanced modelling the real operation against being able to compute
an answer. The tools are those of Lectures 1, 2, 4 and 5.

Download the package in the [Midterm section](#midterm) — read the brief's *At a glance* box and
Section 5 (*How to approach it*) first. Start with a toy instance and have the whole pipeline
running by day 7.

**Released** Mon 19 Oct 10:00 · **Due** Mon 2 Nov 10:00 KST · one ZIP (≤ 200 MB) per student,
submitted on KLMS. Questions in class and by email to the TA; any answer that changes the brief
will be posted here as a new version.

## 2026-09-01 · Lecture notes are online
{pin}

All fourteen chapters are published on this page — open one in the browser to step through it
interactively, or download the PDF of the same slides. Each chapter is a single self-contained
file, so a downloaded deck keeps working with no network.

Announcements for the term will appear here.
