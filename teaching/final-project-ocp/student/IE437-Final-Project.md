# Final Project · One optimisation service for two customers

**IE437 · Team project · 40% of the course grade**

**Due at the end of Monday, 21 December 2026, Korea time. The cutoff is 00:00 KST on Tuesday, 22 December.**

**Start here.** With Python 3.12, run steps 1–3 of the cutting-stock example and reopen a result by its job ID. You can do this before your team receives its GitHub invitation. [Build a server · Korean guide](https://omelet-ai.github.io/optimization-context-protocol/ko/start/engine/index.html#build-a-server) · [Cutting-stock walkthrough · course version](https://github.com/omelet-ai/optimization-context-protocol/tree/fa4862d4f93b6870e09b3ff978912d709bebc929/examples/cutting-stock)

Choose a recurring decision. Give the person making it a working app and give an AI agent access to the same verified algorithm.

- **Build in this order.** Define the decision → model, solve and check it → document the API → deploy the OCP server → use an LLM to build the two customer workflows in one app.
- **Expect two live tests.** The instructor will submit an unseen case directly to your server from **Claude Code**. A classmate will receive **only your app URL**, change an input and interpret the new decision.
- **Submit three items on KLMS.** Your **API Spec**, the **OCP Server URL** ending in `/mcp`, and **one Application URL** for both customers. The TA will post the submission link in the IE437 course announcements.

## Run your first OCP job

Use Git and Python 3.12 in a terminal. The following commands select the same public source used in the course example. [Public OCP repository](https://github.com/omelet-ai/optimization-context-protocol) · [Official Korean OCP website](https://omelet-ai.github.io/optimization-context-protocol/ko/)

```sh
python3.12 --version
git clone https://github.com/omelet-ai/optimization-context-protocol.git
cd optimization-context-protocol
git switch --detach fa4862d4f93b6870e09b3ff978912d709bebc929
```

Open `examples/cutting-stock/README.md` in this checkout. In the same terminal, continue step 1 at the `python3.12 -m venv` command, then run steps 2 and 3. Step 2's `cutplan doctor` should report `READY`. Step 3 submits two orders for 100 cm bars. The 200 cm order needs **two bars**. Increasing one 20 cm piece to 21 cm makes the total 201 cm and requires **three bars**. Each order should return a different `job_id` and a passing check. The local exercise runs without an AI account.

Keep the environment active. Replace `YOUR_JOB_ID` below with the first order's ID. Check that it returns the original two-bar layout and checker report. You will use the same test with your own API.

```sh
python examples/cutting-stock/order.py --config .harness/work/cutplan-demo/config.json --job-id YOUR_JOB_ID
```

## Choose a decision and make a test case

Each team chooses its own topic. Name the person making the decision, what they know at that moment, what action they can take, and the cost or benefit you want to change. Describe their current rule so you can compare both methods on the same inputs. Choose a problem size you can solve during a live demonstration.

**You and your users may create all the data.** Give every field a unit and a valid range. A peer should be able to enter a fresh synthetic case or edit a starting example to match the objective and constraints they have chosen. Make the first case small enough to check by hand.

For example, a one-hour job can start at 09:00 for KRW 6,000 or at 10:00 for KRW 4,000. A customer who needs it finished by 11:00 can choose 10:00. A second customer who needs it finished by 10:00 must choose 09:00. Keep the prices fixed, change the deadline, and check both decisions by listing the eligible slots. Use this reasoning with the decision your team chooses.

## Work through six stages

1. **Propose the problem.** Describe the user, decision variables, data and units, objective, hard constraints and supported size in about one page. Start your API Spec with this material. Have one tiny input and a prediction you can explain. **Suggested checkpoint on 4 December.**
2. **Implement the model, algorithm and checker.** Use an appropriate course method or optimisation library. Compare your method with the current rule. From the original input and the returned decision, independently recompute every hard constraint and the objective. Test the checker against a hand calculation or enumeration.
3. **Package the engine locally.** Follow the public OCP server format. Start your service, discover its capabilities, submit your own data and use the returned job ID to retrieve the result and checks. [OCP runtime FAQ](#ocp-runtime-faq)
4. **Deploy the OCP server first.** Push or merge into the deployment branch specified by the TA. The first Render service runs your algorithm API, checker and OCP wrapper together. At the midpoint, the teaching team will try a new remote job before opening the app. **Suggested checkpoint on 11 December.**
5. **Build the customer application.** Use an LLM to help implement customer A's workflow and adapt it for B. Let the LLM read the discovered contract when mapping each customer's input to the server. The second Render service hosts the app. Try both workflows with a classmate. **Suggested peer trial on 18 December.**
6. **Hand in the three items below.** Open the app in a fresh browser, change an input and reopen the resulting job. Check that your deployed server version agrees with your API Spec.

## Move from the example to your team repository

The TA will invite your GitHub account to your team's repository and send a team email to your KAIST addresses with the **repository link, deployment branch, OCP HTTPS `/mcp` URL and application URL**. Accept the invitation with the invited account, then clone the assigned repository. If the invitation or setup email is missing, contact the TA listed in the syllabus. [IE437 syllabus and TA contact](https://omeletjk.github.io/ie437/#syllabus)

- In `server/content/algorithm.py`, implement the decision rule. Connect it to the API in `adapter.py` and independently check its answers in `checker.py`, both in the same directory.
- Edit `server/content/manifest.json` and its schemas to describe your domain. Keep the API Spec and the server's advertised IDs, versions, units and supported policies in agreement.
- Build both customer workflows in `app/main.py`. Its backend uses the team endpoint and app credential configured by the TA. Update the example's server/API IDs to match yours and display the remote job ID with the checked decision.

The TA connects the repository to both Render services and configures their credentials. Once your app is deployed, open its URL, run a case and reopen the resulting job ID. If a change pushed to the assigned branch does not appear, send the TA the commit you pushed so they can check the deployment.

## Define the API and tell an agent when to use it

Use the **Optimization Context Protocol (OCP)** to package both the algorithm and the knowledge an agent needs to use it. Keep a readable API Spec in your team repository (for example, `docs/api.md`), or supply an annotated schema. Include who the decision is for, the mathematical objective and constraints, and a small request with its expected result. Document the inputs, configuration and output, their units, required fields, defaults, valid ranges, size limits and failure states.

Expose the contract in the OCP package's `content/manifest.json` and the schemas it references. Describe the supported objectives and constraints, a similar request outside the supported scope, and what the host should ask the user if essential data are missing. Advertise the server, API and profile IDs and versions. Report the settings actually applied, the decision, objective value, units, solution status and checker evidence. Distinguish an invalid request, a valid problem with no feasible solution, and a solve that ended without a proof.

An authorised host should discover the server with `ocp_context`, inspect its contract with `ocp_describe`, validate input with `ocp_validate`, submit with `ocp_submit` and follow the ID with `ocp_job`. It should be able to retrieve the decision and check with `ocp_result` and `ocp_evaluate`. Keep authentication in the app backend and the instructor's private configuration.

The course checkout includes the descriptor reference in `spec/server-package/README.md` and the host's call sequence in `docs/users/SERVER_FORMAT_INTEGRATION.md`. [Server package format](https://github.com/omelet-ai/optimization-context-protocol/blob/fa4862d4f93b6870e09b3ff978912d709bebc929/spec/server-package/README.md) · [Server integration guide](https://github.com/omelet-ai/optimization-context-protocol/blob/fa4862d4f93b6870e09b3ff978912d709bebc929/docs/users/SERVER_FORMAT_INTEGRATION.md)

## Show that a second customer can use the same server

Make both customer workflows reachable from one app home page. For each, show the user what to enter, the units, the action to take, the objective value and a relevant constraint. Show the remote job ID and let the user reopen the result. If the server cannot produce a plan, explain what the user can check or change.

Run A and B on the **same base data, same remote endpoint and same released API version**. Let B change a meaningful objective or constraint through the API. Show the effective settings so a peer can explain why the decision, cost or feasibility changed. During a checkpoint, be ready to explain one LLM suggestion you adopted or corrected and the run you used to verify it.

For example, customer A can dispatch all available boxes. Customer B reserves two for walk-in orders. Give both customers the same stock and orders, expose the reserve as an API setting, and show which deliveries B can still make. A classmate should be able to explain the cost of keeping those two boxes.

<a id="ocp-runtime-faq"></a>

## OCP runtime FAQ

These six questions came up when building a local HTTP server and a two-customer app with the course version of OCP. Use them during stage 3.

**1. What goes in `effective_configuration`?** Return the configuration your connector received. The runtime has already merged `configuration_defaults` with the requested settings. Changing or adding a field in that object fails the job with `EFFECTIVE_CONFIGURATION_DRIFT`. Put quantities the solver derives, such as the number of sites actually used, in a declared result field.

**2. How does `ocp_describe` find my API?** Call `ocp_context` first. Select your server from the returned list. Pass its `id` as `server_id` and its `digest` as `expected_digest` to `ocp_describe`, then choose a `section`. The `api` section with `item_id` set to `contract` returns the API identity and version. Omit `item_id` to list a section such as `input`, `objectives`, `constraints`, `metrics` or `interpretation`.

**3. Why did a returned plan fail with `RESULT_SCHEMA_INVALID`?** The runtime checks the plan against your result schema. With `additionalProperties: false`, every returned key must be declared. To allow a field to be omitted, leave it out of `required`. To allow a *present* field to contain a JSON null, include `"null"` in its type, for example `["integer", "null"]`. Submit a small case after changing the schema and reopen the result.

**4. Where do extra Python packages go?** In the course team layout, declare solver dependencies in `server/content/python-dependencies.json`, for example `{"schema": "ocp-python-dependencies/v1", "requires": ["scipy>=1.13,<2"]}`. If you edit the existing team package, add the same requirement to `server/pyproject.toml` so the Render build installs it. If you use `python -m ocp_runtime.authoring init` to generate a package from your content, give it a new output directory. It writes the requirements into the generated `pyproject.toml`.

**5. How do I continue if Python 3.12 reports an `ensurepip` error?** From the public checkout, run `uv venv --python 3.12 --seed .harness/work/cutplan-demo/uv-venv` to create a fresh environment alongside the incomplete one. Activate it with `. .harness/work/cutplan-demo/uv-venv/bin/activate`, then continue at the walkthrough's `python -m pip install` line. Keep this terminal open for the rest of the lab.

**6. How do I tell invalid input, infeasibility and a time limit apart?** A schema error from `ocp_validate` or `ocp_submit` gives `SCHEMA_INVALID` and a path, without creating a job. For a valid but impossible cutting order, the job has an ID and returns `solution_status: "infeasible"`, `result: null` and a proof, for example that a 101 cm piece cannot fit a 100 cm bar. At a solver time limit, report `feasible` if you have a verified feasible plan, or `unknown` if you have none. Set `termination_reason` to `time_limit`. In the app, tell the user whether to correct a field, change a constraint or try a longer solve.

**Reopening a job on Render.** A free web service spins down after 15 minutes without traffic. Its local files are lost on spin-down, restart or redeploy. A job ID stored only on that filesystem may stop resolving. For local runs, reuse the same state directory and identity. The teaching team configures storage for the grading period. [Render free web services](https://render.com/docs/free)

## How your work will be assessed

The instructor will use the Spec to construct an unseen synthetic case, change one meaningful condition, and test an invalid input and, where applicable, an infeasible case. In **Claude Code**, the instructor will discover the server, run the jobs directly and recompute the constraints and objective from the returned decision. A peer will open the **Application URL** in a fresh browser, try the default input, change one value and compare the two customer workflows. Staff record deployment versions and job IDs during these tests.

| Criterion and evidence | Proposed points |
|---|---:|
| **Problem and baseline.** A named decision-maker, a recurring action, a measurable inefficiency and a fair comparison with current practice. | 10 |
| **Mathematical model.** Variables, units, objectives, hard constraints and supported size match the decision. | 15 |
| **Algorithm and solution quality.** The method works on a fresh case. Its performance and the evidence for any quality claim are clear. | 15 |
| **Independent verification.** Reconstruct all hard constraints and the objective. Check a small case and interpret failure states correctly. | 15 |
| **API contract.** A readable, versioned contract with units, examples and failure meanings agrees with the implementation. | 8 |
| **OCP and independent agent use.** Claude Code discovers when and how to call the server and obtains a real job, result and checks. | 12 |
| **Primary application and LLM use.** A peer can create an input, interpret the checked result and act on it. The team can explain an LLM-assisted choice it verified. | 10 |
| **Second customer and reuse.** Different customer policies produce explainable results through the same server and API version. | 10 |
| **Remote reproducibility.** The grader can reach both services, run a fresh request and reopen the resulting job. | 5 |
| **Total** | **100** |

A heuristic can earn full credit. Show that its decisions are feasible, compare them with the baseline under identical conditions, and support your quality claim with a known small optimum or a valid bound. If several decisions tie, the checks and the recomputed objective establish which answers are acceptable.

## Final submission

Sign in to the KAIST Portal, choose **KLMS** under **All Services (전체서비스)** and open **2026 Fall → IE437**. The TA will post the assignment name and direct submission link in that course's announcements. One member submits the following three items on behalf of the team by **00:00 KST on Tuesday, 22 December**. [Open the KAIST Portal](https://portal.kaist.ac.kr/kaist/main/)

1. **API Spec** — Attach a readable document or annotated schema, or paste a link the instructor can open.
2. **OCP Server URL** — Paste the public HTTPS endpoint ending in `/mcp` for the instructor's Claude Code.
3. **Application URL** — Paste one web address from which a classmate can open both customer workflows.
