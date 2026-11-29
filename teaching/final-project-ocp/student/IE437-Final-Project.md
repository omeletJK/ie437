# Final Project · One optimisation service for two customers

**IE437 · Team project · 40% of the course grade**

**Due at the end of Monday, 21 December 2026, Korea time. The cutoff is 00:00 KST on Tuesday, 22 December.**

Choose a recurring decision. Give the person making it a working app and give an AI agent access to the same verified algorithm.

- **Build in this order.** Define the decision → model, solve and check it → document the API → deploy the OCP server → use an LLM to build the two customer workflows in one app.
- **Expect two live tests.** The instructor will submit an unseen case directly to your server from **Claude Code**. A classmate will receive **only your app URL**, change an input and interpret the new decision.
- **Submit three items.** Your **API Spec**, the **OCP Server URL** ending in `/mcp`, and **one Application URL** for both customers.

## Choose a decision and make a test case

Each team chooses its own topic. Name the person making the decision, what they know at that moment, what action they can take, and the cost or benefit you want to change. Describe their current rule so you can compare both methods on the same inputs. Choose a problem size you can solve during a live demonstration.

**You and your users may create all the data.** Give every field a unit and a valid range. A peer should be able to enter a fresh synthetic case or edit a starting example to match the objective and constraints they have chosen. Make the first case small enough to check by hand.

For example, a one-hour job can start at 09:00 for KRW 6,000 or at 10:00 for KRW 4,000. A customer who needs it finished by 11:00 can choose 10:00. A second customer who needs it finished by 10:00 must choose 09:00. Keep the prices fixed, change the deadline, and check both decisions by listing the eligible slots. Use this reasoning with the decision your team chooses.

## Work through six stages

1. **Propose the problem.** Describe the user, decision variables, data and units, objective, hard constraints and supported size in about one page. Start your API Spec with this material. Have one tiny input and a prediction you can explain. **Suggested checkpoint on 4 December.**
2. **Implement the model, algorithm and checker.** Use an appropriate course method or optimisation library. Compare your method with the current rule. From the original input and the returned decision, independently recompute every hard constraint and the objective. Test the checker against a hand calculation or enumeration.
3. **Package the engine locally.** Follow the public OCP server format. Start your service, discover its capabilities, submit your own data and use the returned job ID to retrieve the result and checks.
4. **Deploy the OCP server first.** The teaching team connects one GitHub repository per team to two Render web services. Push or merge into the assigned branch to deploy. The first service contains your algorithm API, checker and OCP wrapper together. At the midpoint, the teaching team will try a new remote job before opening the app. **Suggested checkpoint on 11 December.**
5. **Build the customer application.** Use an LLM to help implement customer A's workflow and adapt it for B. Let the LLM read the discovered contract when mapping each customer's input to the server. The second Render service hosts the app. Try both workflows with a classmate. **Suggested peer trial on 18 December.**
6. **Hand in the three items below.** Open the app in a fresh browser, change an input and reopen the resulting job. Check that your deployed server version agrees with your API Spec.

## Define the API and tell an agent when to use it

Use the **Optimization Context Protocol (OCP)** to package both the algorithm and the knowledge an agent needs to use it. Keep a readable API Spec in your team repository (for example, `docs/api.md`), or supply an annotated schema. Include who the decision is for, the mathematical objective and constraints, and a small request with its expected result. Document the inputs, configuration and output, their units, required fields, defaults, valid ranges, size limits and failure states.

Expose the contract in the OCP package's `content/manifest.json` and the schemas it references. Describe the supported objectives and constraints, a similar request outside the supported scope, and what the host should ask the user if essential data are missing. Advertise the server, API and profile IDs and versions. Report the settings actually applied, the decision, objective value, units, solution status and checker evidence. Distinguish an invalid request, a valid problem with no feasible solution, and a solve that ended without a proof.

An authorised host should discover the server with `ocp_context`, inspect its contract with `ocp_describe`, validate input with `ocp_validate`, submit with `ocp_submit` and follow the ID with `ocp_job`. It should be able to retrieve the decision and check with `ocp_result` and `ocp_evaluate`. Keep authentication in the app backend and the instructor's private configuration.

**Start with the two public OCP resources.** The course uses public revision `fa4862d4f93b6870e09b3ff978912d709bebc929`. In a clone of the repository, run `git switch --detach fa4862d4f93b6870e09b3ff978912d709bebc929` and follow the cutting-stock walkthrough. Find the algorithm, adapter, checker and manifest before replacing them with your team's model. [Public OCP repository](https://github.com/omelet-ai/optimization-context-protocol) · [Official Korean website](https://omelet-ai.github.io/optimization-context-protocol/ko/) · [Cutting-stock walkthrough](https://github.com/omelet-ai/optimization-context-protocol/tree/fa4862d4f93b6870e09b3ff978912d709bebc929/examples/cutting-stock) · [Server package format](https://github.com/omelet-ai/optimization-context-protocol/blob/fa4862d4f93b6870e09b3ff978912d709bebc929/spec/server-package/README.md) · [Server integration guide](https://github.com/omelet-ai/optimization-context-protocol/blob/fa4862d4f93b6870e09b3ff978912d709bebc929/docs/users/SERVER_FORMAT_INTEGRATION.md)

## Show that a second customer can use the same server

Make both customer workflows reachable from one app home page. For each, show the user what to enter, the units, the action to take, the objective value and a relevant constraint. Show the remote job ID and let the user reopen the result. If the server cannot produce a plan, explain what the user can check or change.

Run A and B on the **same base data, same remote endpoint and same released API version**. Let B change a meaningful objective or constraint through the API. Show the effective settings so a peer can explain why the decision, cost or feasibility changed. During a checkpoint, be ready to explain one LLM suggestion you adopted or corrected and the run you used to verify it.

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

Submit once per team through the course's private submission channel. Copy these three fields into your submission by **00:00 KST on Tuesday, 22 December**.

1. **API Spec** — Attach a readable document or annotated schema, or paste a link the instructor can open.
2. **OCP Server URL** — Paste the public HTTPS endpoint ending in `/mcp` for the instructor's Claude Code.
3. **Application URL** — Paste one web address from which a classmate can open both customer workflows.
