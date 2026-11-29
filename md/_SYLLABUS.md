---
# ============================================================
# md/_SYLLABUS.md — the syllabus section of the landing page.
# Edit this file, run `node site.mjs`, and html/index.html is redrawn.
#
# This file owns the practical facts of the term: who teaches it, when
# and where it meets, how it is graded, and what the final project asks
# for. They live here rather than in _SITE.md so that one fact has
# exactly one home.
# ============================================================
term: 2026 Fall
heading: How the term runs
lede: >
  An upper-undergraduate course on data-driven decision making, with research extensions.
  Everything you need is on this page — the fourteen chapters below are the
  material, and there is no textbook to buy.

# The people. `hours` and `office` are optional; a missing one is simply
# not printed.
people:
  - role: Instructor
    name: Jinkyoo Park
    office: "E2-1, #4212"          # quoted: an unquoted # starts a YAML comment
    email: jinkyoo.park@kaist.ac.kr
    hours: Mon 16:00 – 17:00, straight after class · other times by appointment, by email
  - role: Teaching assistant
    name: Inhyuck Song
    email: son9ih@kaist.ac.kr

# The practical facts, printed as the strip under the people.
facts:
  Term: 2026 Fall
  Lectures: Mon & Wed · 14:30 – 15:45
  Location: "(E2-2) Industrial Engineering & Management Bldg. #1501"
  Expected preparation: Calculus, linear algebra, basic probability, and Python
  Textbook: None — these lecture notes are the material
  Language: English

# Assessment. The weights must sum to 100; site.mjs asserts it, because a
# syllabus that does not add up is the one thing on this page nobody can
# be allowed to read wrong. `tba: true` badges an item whose details are
# still to be announced.
grading:
  - name: Final project
    weight: 40
    body: >
      Choose a recurring decision in industry or everyday life, then model, solve and
      verify it. Deploy an OCP server and a web app for two customers. Read the
      [final project brief](final-project/) for the deadline, submission form and criteria.
  - name: Midterm examination
    weight: 30
    body: >
      A two-week take-home project in the form of Assignment 1, over the first
      half of the course — optimisation modelling, Bayesian statistics, Bayesian
      optimisation, and design optimisation from a fixed dataset — applied to one
      hierarchical decision problem. A problem definition, an interactive
      demonstration and a proposal, with the methods prescribed. The brief and
      the dates are in the [Midterm section](#midterm).
  - name: Assignments
    weight: 20
    tba: true
    body: >
      **Two** assignments, each run as a hackathon: a problem taken from a
      well-posed statement through to a working algorithm in a single sitting.
      They are rehearsals for the project's middle stage — formulate, solve,
      verify — at a scale you can finish in a day. Details are announced with each.
  - name: Attendance
    weight: 10
    body: >
      Lectures meet on Monday and Wednesday at 14:30 in the same room, and
      attendance is recorded.

# ------------------------------------------------------------
# The final project. It is the one deliverable that leaves the
# classroom, so it gets its own block under the assessment table
# rather than a line inside it. The three stages are the course's
# whole argument in miniature: a problem is not solved until
# somebody can run the solution.
# ------------------------------------------------------------
project:
  heading: The final project
  tagline: One optimisation service for two customers
  lede: >
    Choose a decision someone makes in industry or everyday life. Your team and
    your users may create synthetic inputs that match the objectives and constraints.
    Build an algorithm, check the decisions it returns and let two customers use it.
  stages:
    - n: "01"
      name: Business context
      tone: amber
      q: Is this worth solving?
      body: >
        Begin where the problem lives rather than where the mathematics is convenient.
        Who decides, how often, and under what constraint? What does a better decision
        earn, and what does current practice already achieve? You finish this stage with
        a problem you can defend as worth solving and a **baseline you will have to beat**.
    - n: "02"
      name: Algorithm
      tone: teal
      q: Is the answer right?
      body: >
        Translate the situation into something computable — the objective, the levers,
        the constraints, and the part you do not know — then build the decision algorithm
        using an appropriate core method from this course. Compare it with the baseline
        under the same conditions, test against held-out evidence, and explain where it
        improves or fails. The project does not require implementing every research paper.
    - n: "03"
      name: Application
      tone: plum
      q: Does it reach the user?
      body: >
        Document the algorithm API and package it as an **OCP server** the instructor
        can call directly from Claude Code. Use an LLM to build an app for two customers.
        Show how a different objective or constraint changes the result on the same server.
  deliverables:
    - name: API Spec
      body: A readable document or annotated schema that describes the model, inputs, settings, outputs and failures. Submit a file or a link.
    - name: OCP Server URL
      body: The team's public HTTPS endpoint ending in `/mcp`, where the instructor will submit a fresh case from Claude Code.
    - name: Application URL
      body: One web address where a peer can open both customer workflows, change an input and interpret the result.
  note: >
    Submit once per team on KLMS by the end of Monday 21 December 2026
    (Tuesday 22 December at 00:00 KST). The TA will post the submission link in the IE437 course announcements.
    [View the full project brief and submission form](final-project/).
---

The course opens with optimisation and the fundamentals of Bayesian statistics, then spends its
static half on making a design decision from data alone — Bayesian optimisation when you may still
query the world, and surrogate-based and generative design optimisation when you may not. The
dynamic half turns to decisions that unfold over time: Markov decision processes and dynamic
programming, then value-based, policy-based, model-based and finally offline reinforcement learning.

In the final project you will implement an algorithm, package its API in an OCP server,
and use the same deployed server from an AI agent and a web application.
