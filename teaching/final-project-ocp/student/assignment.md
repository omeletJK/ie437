# IE437 final project · Build an optimisation service for two customers

**Team project · 40% of the course grade · Due by the end of Monday, 21 December 2026, Korea time (cutoff 00:00 KST on Tuesday, 22 December).**

Find a decision someone repeatedly makes at work or in everyday life. What do they know when they decide? What could they do differently tomorrow? Build an algorithm that recommends an action, check its answer, and give other people two ways to use it.

| | What your team will do |
|---|---|
| **Build** | A mathematical model and algorithm, an independent checker, a documented API packaged as an open-source-format OCP Server, and an LLM-assisted web application. Show how a second customer can use the same server with a different objective or constraint. |
| **Work in this order** | Propose the decision → model it, solve and check a tiny case → package the API and run it locally → deploy the OCP server → build and deploy the two customer experiences. |
| **Expect two live tests** | The instructor will connect **Claude Code directly to your server** and submit a fresh case. A classmate will receive **only the app URL**, change an input and explain the new decision. |
| **Hand in three items** | **1. API Spec** (a document or annotated schema, as a file or readable link). **2. OCP Server URL** (the public HTTPS endpoint ending in `/mcp`). **3. Application URL** (one web address from which a peer can open both customer workflows). |

Start with the public OCP repository and Korean website. The cutting-stock walkthrough in the repository shows how a Python function, its contract and its checker become one server. The practice example is a model for packaging your team's own problem. [Public OCP repository](https://github.com/omelet-ai/optimization-context-protocol) · [Official website in Korean](https://omelet-ai.github.io/optimization-context-protocol/ko/) · [Worked cutting-stock example](https://github.com/omelet-ai/optimization-context-protocol/tree/fa4862d4f93b6870e09b3ff978912d709bebc929/examples/cutting-stock)

For a first local run, clone the public repo as shown in the walkthrough. In that checkout, run `git switch --detach fa4862d4f93b6870e09b3ff978912d709bebc929` to select the course version, then complete steps 1–3. With 100 cm bars, changing one 20 cm piece to 21 cm takes the order from two bars to three. Read the result using the returned job ID. Then open the assigned team repo and locate the equivalents of the example's `algorithm.py`, `adapter.py`, `checker.py` and `manifest.json`. These are the parts you will author for your decision.

**First local run.** Use Python 3.12, follow steps 1–3 of the course version of the cutting-stock walkthrough and reopen a result by job ID. Practice orders use two and three 100 cm bars. [Korean guide to building a server](https://omelet-ai.github.io/optimization-context-protocol/ko/start/engine/index.html#build-a-server) · [Current course brief and commands](https://omeletjk.github.io/ie437/final-project/)

## Choose your own topic and create your data

Each team chooses a recurring decision from any industry or from everyday life. Identify who makes it, what they do today and how they would judge a better decision. Define the variables, objective, hard constraints and a manageable problem size. Pick an appropriate course method and a simple baseline. You may use an optimisation library.

Assume users can create synthetic data for the objective and constraints they select. Your team can carry out the entire project with data you make up. In the API Spec, give the fields, units and valid ranges so another person can construct a fresh input. In the app, let that person enter values or edit a starting example. Begin with a case small enough to check by hand. [Guide to choosing a decision and designing synthetic inputs](project-topics.md)

## From proposal to final hand-in

The checkpoint dates below are **proposed working dates**. The final deadline is given at the top. The TA will invite your GitHub account and email the repository link, deployment branch, OCP endpoint and app URL to your team's KAIST addresses. Work on the algorithm, adapter, checker and manifest in `server/content/` and the app in `app/main.py`. The TA configures both Render services and their credentials. You deploy your changes by pushing or merging into that branch.

| Stage | Your work | Evidence you can move on |
|---|---|---|
| 1 · Proposal · suggested 4 Dec | Choose your topic and outline the operator, decision, objective and constraints in the first draft of your API Spec. Identify a second customer with a different policy. | You can explain which decision should change on a tiny synthetic input and why. |
| 2 · API and model | Define inputs, configuration and outputs. Implement the engine and a separate calculation that checks the returned decision against the original input. | Readable API Spec, one worked calculation, baseline comparison under identical conditions. |
| 3 · Local OCP run | Package your schemas, capability descriptions, connector and checker. Discover the server, submit your data and retrieve the result. | Local job ID, returned decision and independent check. |
| 4 · Midpoint · suggested 11 Dec | Push the server. The TA uses the team's `/mcp` address and the credential already configured for grading. | A fresh **remote** job returns a result and a checker report without opening the app. |
| 5 · Customer applications · suggested peer trial 18 Dec | Use an LLM to build customer A's workflow and adapt it for B. Connect both to the same remote server. | A classmate enters or edits data in A, tries B on the same case and explains the difference. |
| 6 · Final | Submit the API Spec, OCP Server URL and Application URL through the assignment link the TA posts in the 2026 Fall IE437 course announcements on KLMS. [KAIST Portal → All Services → KLMS](https://portal.kaist.ac.kr/kaist/main/) | The instructor can run a fresh case and a peer can reach both customer workflows from the app's home page. [Three-field submission form](submission-template.md) |

## What the API and OCP package must tell a host

You can write the **API Spec** in your team repo (for example, `docs/api.md`) or provide an annotated schema. Include a small synthetic request, the setting it uses and the result a user should expect. In the OCP package, `server/content/manifest.json` is the course layout for the official `content/manifest.json`. Make the declared schemas and capabilities agree with what the connector executes. The engine and checker can be Python modules inside this one OCP web service. The other Render web service runs your app.

- **When to call it.** Name the user, decision, supported use, size limit, assumptions and one similar request outside the supported scope. Put these meanings in the discoverable OCP descriptions, including the localised summary and schema descriptions.
- **How to call it.** Declare the server, API and profile IDs and versions, input/configuration/result schemas, required fields, units, defaults, objectives and enforced constraints. Show a request, a changed policy, and how to read the decision and metrics. Tell the host which missing information it should ask for.
- **What the answer establishes.** Report the configuration actually used, decision, units, objective value, solution status and checker evidence. Identify invalid input, valid but infeasible input where applicable, and a solve that ends without a proof. State what evidence supports any claim of optimality.

Using the published format, an authorised host should be able to discover the server with `ocp_context`, inspect its contract with `ocp_describe`, validate a case with `ocp_validate`, submit with `ocp_submit`, follow its ID with `ocp_job` and read `ocp_result` and `ocp_evaluate`. A host should be able to do this from the server's descriptions. [OCP package format](https://github.com/omelet-ai/optimization-context-protocol/blob/fa4862d4f93b6870e09b3ff978912d709bebc929/spec/server-package/README.md) · [Server integration guide](https://github.com/omelet-ai/optimization-context-protocol/blob/fa4862d4f93b6870e09b3ff978912d709bebc929/docs/users/SERVER_FORMAT_INTEGRATION.md)

## Demonstrate reuse for two customers

Give A an interface for a real decision. Label editable inputs and units, let the user run the model, and show the recommended action, its cost or benefit, a relevant constraint and the remote job ID. Give the user a way to reopen that job. If a solve cannot produce a plan, explain what the user can check or change.

Build B for a named customer with a genuinely different objective or constraint. For example, a storefront needs dispatchers to reserve two boxes for walk-in orders. B asks for the reserve, sends it as a supported setting and shows what stock is protected and what the policy costs. Two routes or two clearly selectable customer workflows in **one deployed app** are sufficient. Both use the **same endpoint and same released server/API version**.

Make both workflows reachable from the submitted Application URL. A peer should be able to use the same synthetic data for A and B and see how the effective policy changes the decision, its cost or feasibility. Show the relevant setting and the checked result in each workflow so the peer can explain the difference.

Use an LLM when building or adapting the app. Let it read the contract returned by your server, or give it the relevant discovery output. For example, ask it to map B's reserve field to the advertised constraint and show remaining capacity from the result. In your team's working notes, keep one example of a suggestion you adopted or corrected and how an actual run verified it. The app can use forms or a conversational interface.

## How grading works

The instructor uses your API Spec to construct an unseen synthetic case, then uses Claude Code to discover the server, submit the case directly and retrieve the decision and checker report. The instructor changes a meaningful condition and tests the handling of erroneous or infeasible requests. A classmate opens the app from its URL, enters or edits synthetic data, and interprets the result. Staff record the versions, deployment commit and job IDs from their own checks.

| Criterion | Proposed points | What earns credit |
|---|---:|---|
| Problem and baseline | 10 | A real operator, repeated decision, cost of the current practice and a fair comparison. |
| Mathematical model | 15 | Variables and units, objective, hard constraints, assumptions and supported size agree with the decision. |
| Algorithm and solution quality | 15 | A working method, measured performance on a fresh case, comparison with the baseline and evidence proportionate to any quality claim. A heuristic can earn full credit. |
| Independent verification | 15 | A separate check reconstructs each hard constraint and the objective from the input and returned decision. A tiny case has a hand calculation, enumeration or bound. Failure cases are interpreted correctly. |
| API contract | 8 | Versioned, readable input/configuration/result contract, units, examples and failure meanings match the implementation. |
| OCP and independent agent use | 12 | The package follows the public format. Claude Code can determine when and how to use it and obtain a real job, result and checks. |
| Primary application and LLM use | 10 | A peer can construct a synthetic input and act on its checked result. The team can explain an LLM-assisted implementation choice it verified. |
| Second customer and reuse | 10 | Both workflows use one released server. A peer can change customer policy on the same case and interpret the two remote decisions. |
| Remote reproducibility | 5 | A grader can reach both services, construct a fresh request from the Spec, reproduce the calculation and reopen the resulting job. |
| **Total** | **100** | **The project contributes 40% of the course grade.** |

