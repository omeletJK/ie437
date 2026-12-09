---
ch: 3
title: Bayesian Networks
subtitle: A belief about many things is a graph
tagline: Structure makes the joint tractable, and decision nodes lead to every later lecture
blurb: >-
  A belief about many variables at once is drawn as a graph. Factorisation makes an intractable
  joint tractable, and each missing edge is a conditional independence read off the graph.
  Decision and utility nodes turn the network into an influence diagram, a decision model that
  leads to the MDPs of the second half of the course.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST
cube:
  stages: static
  model: data-driven
  agents: single agent
inherits: a belief over one parameter (Lecture 2)
handoff: structured belief, plus decision and utility nodes — the influence diagram, a precursor to MDPs (Lectures 4 and 7)
questions:
  - Why a graph?
  - What does it encode?
  - How do I infer?
  - How do I decide?
---

### Bayesian Networks
{layout: title}

### Lecture 2 updated a belief about one unknown
::: figure.plain original-system-modeling | 590
A Bayesian network combines probability, statistics and graph theory.
:::

A Bayesian network connects many interacting variables.\
It **represents a system, infers its hidden parts and then decides**.

::: note
Source alignment: original PDF p. 3. Lecture 2 updated one unknown; this lecture carries a belief over many.
:::

### Learning route — four acts and one interlude
| Part | Question |
|---|---|
| **Act 1 · The joint as a graph** | Why a graph? |
| **Act 2 · What the graph encodes** | What does it encode? |
| **Act 3 · Reasoning with the network** | How do I infer? |
| **Learning and filtering** | How are the tables learned, and how is a hidden state tracked? |
| **Act 4 · From belief to decision** | How do I decide? |

The lecture uses Bayes' rule and marginalisation from Lecture 2.

::: keypoint
The exercises compute a posterior, one filtering update and an expected-utility choice.
The temperature exercises ask for a prediction before each calculation.
:::

::: note
The route is represent, infer, learn the local tables, track a hidden state, then choose by utility. The temperature thread runs predict, calculate, reveal and check, then change one condition. The former appendix and extension slides now sit in the body at their source positions: hybrid networks before Naive Bayes, structure learning after parameter learning, the time-series models before the Kalman filter, and the many-decision formula after the sequential decision slide.
:::

## Act 1 — the joint as a graph
{short: ACT 1, num: Act 1}

**Q1.** A Bayesian network writes the joint distribution as a graph of small local tables.

### A joint, written out in full
{q: 1}

::: qstrip
:::

::: cols
::: col
| $A$ | $B$ | $C$ | $P(A,B,C)$ |
|---|---|---|---|
| 0 | 0 | 0 | 0.08 |
| 0 | 0 | 1 | 0.15 |
| 0 | 1 | 0 | 0.05 |
| 0 | 1 | 1 | 0.10 |
| 1 | 0 | 0 | 0.14 |
| 1 | 0 | 1 | 0.18 |
| 1 | 1 | 0 | 0.19 |
| 1 | 1 | 1 | 0.11 |
:::
::: col.accent Three binary variables, and what the table costs
The table has $2^3 = 8$ rows, one per combination of $A$, $B$ and $C$.\
The rows sum to 1, so $2^3-1 = 7$ numbers are free.

Every question about $A$, $B$ and $C$ sums some of its rows.

The table grows ==exponentially with the number of variables.==\
It cannot state that $A$ is irrelevant to $C$ once $B$ is known.

:::
:::

### Directed and undirected graphs — an arrow gives a direction

::: figure.plain original-directed-undirected | 770
The figure keeps the source's node positions and arrow directions.
:::

::: keypoint
An edge connects two nodes, and an arrow also gives a direction.
A Bayesian network uses directed edges.
:::

::: note
Source alignment: original PDF p. 6.
:::

### A directed acyclic graph, and the words for reading one
::: figure.plain original-cycle-dag | 780
A directed cycle returns to its starting node along the arrows.
:::

A **directed acyclic graph**, or DAG, has no directed cycle.\
The left graph returns to $A$ along $A\to B\to C\to A$.

::: keypoint
A DAG has a **topological order**, in which each variable comes after its parents.
A directed cycle has no such order.
:::

::: note
Source alignment: original PDF p. 7.
:::

### One graph three ways — nodes, edges and a matrix

::: figure.plain original-graph-vocabulary | 950
One eight-node graph appears as a drawing, an edge list and an adjacency matrix.
:::

::: keypoint
The arrows into $x_4$ come from its parents $x_1,x_2,x_3$.
The arrows out of $x_4$ go to its children $x_5,x_6$.
:::

::: note
Source alignment: original PDF p. 8.
:::

### A satellite — two causes and two visible symptoms

::: figure.plain original-satellite | 870
The source's satellite system forms a diamond.
:::

::: keypoint
Battery $B$ and solar panel $S$ feed the electrical state $E$.
$E$ feeds the trajectory $D$ and the communication $C$.
:::

::: note
Source alignment: original PDF p. 11, pp. 10–12. Each node is a random variable.
:::

### The factorisation — one joint, written locally
A **Bayesian network** specifies $p(x_1,\ldots,x_n)=\prod_i p(x_i\mid\mathrm{pa}_i)$ on a DAG.

::: figure.plain original-satellite-tables | 740
Each table sits beside the node whose local distribution it specifies.
:::

$$p(B,S,E,D,C)=p(B)p(S)p(E\mid B,S)p(D\mid E)p(C\mid E).$$

The network has $1+1+4+2+2=10$ free parameters, against $2^5-1=31$ for the full joint.

::: note
Source alignment: original PDF p. 13.
:::

### A two-node calculation — multiply, then sum
{sub: an illustrative sensor model}

$F$ is a machine fault, $A$ is an alarm, and $F\to A$.\
The model has $P(F)=0.1$, $P(A\mid F)=0.8$ and $P(A\mid\neg F)=0.2$.

| Case | Local probabilities | Joint probability |
|---|---|---|
| Fault and alarm | $0.1\times0.8$ | $0.08$ |
| No fault and alarm | $0.9\times0.2$ | $0.18$ |

The alarm probability sums over both cases, $P(A)=0.08+0.18=0.26$.

$$P(F\mid A)=\frac{P(F,A)}{P(A)}=\frac{0.08}{0.26}\approx0.308.$$

::: keypoint
==The calculation multiplies along a case, adds exclusive cases and normalises.==
The alarm raises the fault probability from 10% to about 31%, not to certainty.
:::

### Parameter counts — the network grows linearly, the joint exponentially
{fill: top}

::: widget factor-count
The full joint costs $2^n-1$ numbers.
A bound on the number of parents bounds the table of each binary node.
==The network then grows linearly in the number of nodes.==
The satellite sits at $n=5$, where 31 numbers become 10.
:::

### A joint distribution is exponentially large
{fill: center}

The joint $p(x_1,\dots,x_n)$ of $n$ binary variables is a table of $2^n$ rows.\
It takes

$$2^n - 1 \quad\text{independent numbers} \qquad (M^n - 1 \text{ if each variable has } M \text{ values})$$

::: reveal
Five binary variables need 31 numbers, and thirty need over a billion.\
==Such a table cannot be stored, estimated from data or summed over.==
:::

::: reveal
::: keypoint
==A graph of small local tables replaces the full table.==
:::
:::

::: note
Twenty binary variables need 1 048 575 numbers. The way out is structure: a belief about many things is a graph.
:::

### Every distribution is a Bayesian network — the graph alone saves nothing
The chain rule already writes any joint as a product of conditionals:

$$p(x_1,\dots,x_n) = p(x_n\mid x_1,\dots,x_{n-1})\,p(x_{n-1}\mid x_1,\dots,x_{n-2})\cdots p(x_1)$$

This product is a Bayesian network on the *fully connected* DAG.\
It costs exactly $2^n-1$ numbers and saves nothing.

::: reveal
::: keypoint
The saving does not come from the factorisation.
==It comes from the edges that the graph leaves out.==
:::
:::

::: reveal
::: small
The factor $p(C \mid E)$ instead of $p(C \mid E,B,S,D)$ claims a conditional independence.
Every missing arrow is a modelling assumption.
Act 2 states exactly which assumptions a DAG makes.
:::
:::

::: note
The claim behind p(C | E): once the electrical state is known, the other listed variables add no information about communication loss. Observing the descendants D and C can still change the belief about E, even when B and S are known. The DAG is the model, and every missing arrow is an assumption the modeller must defend.
:::

### Check — where the saving comes from
{q: 1}

::: quiz A Bayesian network factorises the joint as $\prod_i p(x_i \mid \mathrm{pa}(x_i))$.<br>Where does the reduction from $2^n$ numbers come from?
- =From the edges left *out*, since each factor conditions only on its parents
- From the factorisation itself, the product of conditionals
- From assuming every variable is binary
- From the topological ordering chosen for the chain rule
The chain rule $p(x_1)p(x_2 \mid x_1)p(x_3 \mid x_1,x_2)\cdots$ is **always** true and saves nothing. Its last factor still conditions on everything. Each missing edge claims a conditional independence, and the missing edges give the reduction. A Bayesian network therefore states what does *not* influence what. Its compactness is only as good as those claims.
:::

## Act 2 — what the graph encodes
{short: ACT 2, num: Act 2}

**Q2.** The graph specifies which variables are conditionally independent.

### Conditional independence — the meaning of a missing edge
{q: 2}

::: qstrip
:::

::: cols
::: col Independence
$$X \perp Y \iff p(X,Y) = p(X)p(Y)$$

The same condition is $p(X\mid Y) = p(X)$, so $Y$ carries no information about $X$.
:::
::: col.accent Conditional independence
$$X \perp Y \mid Z \iff p(X,Y\mid Z) = p(X\mid Z)\,p(Y\mid Z)$$

The same condition is $p(X\mid Y,Z) = p(X\mid Z)$.\
==$Y$ adds no information about $X$ once $Z$ is known.==
:::
:::

::: reveal
A DAG guarantees the **local Markov property**.\
Each variable is independent of its non-descendants given its parents.\
The satellite network gives $C \perp B \mid E$ and $D \perp S \mid E$.
:::

::: reveal
::: small
The missing edges $B \to C$ and $S \to D$ state exactly these independences.
The table $p(C \mid E)$ therefore has two free numbers instead of sixteen.
:::
:::

::: note
In words: a known battery failure does not move the belief about communication loss once the state of the electrical system is known. Conditioning on four binary variables would need sixteen numbers.
:::

### The collider — conditioning couples its two causes

::: figure.plain original-three-structures | 575
Conditioning separates the blue rows and can couple the red row.
:::

::: keypoint
The three blue rows factorise once $z$ is observed.
The factor $p(z\mid x,y)$ in the red row still connects the two causes.
:::

::: note
Source alignment: original PDF p. 16.
:::

### Three structures, three verdicts
Two variables joined through a third form one of three shapes.\
Their independence depends on the shape *and* on whether the middle node is observed.

::: table center
| structure | shape | $X \perp Y$ with $Z$ **unobserved** | $X \perp Y$ **given** $Z$ |
|---|---|---|---|
| chain | $X \to Z \to Y$ | not guaranteed | **yes** |
| fork (common cause) | $X \leftarrow Z \to Y$ | not guaranteed | **yes** |
| collider (common effect) | $X \to Z \leftarrow Y$ | **yes** | ==not guaranteed== |
:::

::: reveal
An observed middle node **blocks** a chain or a fork.\
An observed collider **opens** the path, and an open path permits dependence:

$$\begin{aligned}
\text{fork: }\quad p(x,y\mid z)&=p(x\mid z)p(y\mid z),\\
\text{collider: }\quad p(x,y\mid z)&=\frac{p(x)p(y)\,\hl{p(z\mid x,y)}}{p(z)}\;\not\equiv\;p(x\mid z)p(y\mid z).
\end{aligned}$$
:::

::: note
A blocked path guarantees independence for every compatible probability table. An open path permits dependence but does not force it.
:::

### Marginalise or condition — the connection changes

::: figure.plain original-marginalize-condition | 790
The left graph has a common cause, and the right graph has a common effect.
:::

::: keypoint
A crossed-out $z$ is summed out, and a shaded $z$ is observed.
:::

::: note
A remaining line permits dependence, and disconnected nodes are independent. Source alignment: original PDF p. 17.
:::

### Explaining away — the collider, in words
{sub: the world stays the same, and our knowledge changes}

::: figure.plain original-satellite-observed | 840
The electrical failure is observed, and the competing causes are highlighted.
:::

$B$ and $S$ start independent, and then the failure of $E$ is observed.\
An observed battery failure then explains $E$, so a panel failure becomes less likely.

::: keypoint
The collider permits **explaining away**.
:::

::: note
Its probability table sets the sign and the size of the dependence. Source alignment: original PDF p. 24.
:::

### Wet grass — the graph and its probability tables

::: figure.plain original-wet-grass | 650
The graph sits above its local probability tables.
The corrected label reads $p(T\mid R,S)$.
:::

::: keypoint
The model comes first.
The question is whether wet grass supports the sprinkler, the rain or both.
:::

::: note
Source alignment: original PDF p. 19.
:::

### Wet grass — explaining away, with numbers
{sub: Example 3.1}

::: cols
::: col The model
$S$ sprinkler on · $R$ raining\
$T$ Tracey's grass wet · $J$ Jack's grass wet

$$S \to T \leftarrow R \to J$$

$$p(T,J,R,S) = p(T\mid R,S)\,p(J\mid R)\,p(R)\,p(S)$$

$p(S{=}1) = 0.1$ and $p(R{=}1)=0.2$.\
Rain wets the grass for certain, and the sprinkler alone wets it with probability 0.9.\
$p(J{=}1\mid R{=}1)=1$ and $p(J{=}1\mid R{=}0)=0.2$.
:::
::: col.accent The two queries
$$p(S{=}1) = \hl{0.100}$$

$$p(S{=}1\mid T{=}1) = \frac{0.092}{0.272} = \hl{0.338}$$

$$p(S{=}1\mid T{=}1,J{=}1) = \frac{0.0344}{0.2144} = \hl{0.160}$$

Tracey's grass more than triples the sprinkler's probability.\
Jack's grass ==supports the rival cause== and halves it again.
:::
:::

::: reveal
::: small
$J$ is a child of $R$ and not on the collider path.
It moves the answer only through $R$, which competes with $S$ to explain $T$.
$p(S{=}1 \mid J{=}1) = 0.100$ exactly when $T$ is unobserved.
:::
:::

::: note
The grass is dry when neither cause acts. With T unobserved, Jack's lawn says nothing about Tracey's sprinkler.
:::

### Wet grass — observe nodes and read the posterior
{fill: top}

::: widget explaining-away
A click on a node observes it, and the readout is the exact posterior of the sprinkler.
The blue collider path $S \to T \leftarrow R$ lights when an observed $T$ opens it.
==An observed $J$ then lets the rain explain the sprinkler away.==
An observed $R$ returns the sprinkler to its prior.
:::

::: note
The readout enumerates all sixteen states. With the rain known, wet grass says nothing more about the sprinkler.
:::

### Burglar alarm — two competing explanations

::: figure.plain original-alarm | 790
The first prior label is corrected to $P(B=1)=0.01$.
:::

::: keypoint
The alarm has two parents, burglary $B$ and earthquake $E$.
A radio report about $E$ changes the belief about $B$ once the alarm is heard.
:::

::: note
Source alignment: original PDF p. 21.
:::

### Burglar alarm — explaining away with numbers
{sub: Example 3.2}

::: cols
::: col The model
$B$ burgled · $E$ earthquake\
$A$ alarm sounds · $R$ radio reports a quake

$$B \to A \leftarrow E \to R$$

$p(B{=}1) = 0.01$ and $p(E{=}1) = 10^{-6}$.\
The alarm almost surely sounds when either cause occurs and almost never otherwise.\
The radio reports a quake exactly when one occurs.
:::
::: col.accent The queries
$$p(B{=}1) = 0.01$$

$$p(B{=}1 \mid A{=}1) = \hl{0.99}$$

$$p(B{=}1 \mid A{=}1, R{=}1) = \hl{0.01}$$

The alarm makes a burglary almost certain.\
One radio bulletin about the quake sends it ==back to the prior.==
:::
:::

::: reveal
::: small
No edge connects $R$ and $B$, and the two are marginally independent.
They become strongly dependent once the alarm is heard, as in the wet grass.
:::
:::

### Missing edges — cheaper storage, learning and reasoning
::: flow | | 
- **Storage** | $2^n-1$ numbers collapse to a sum of small local tables
- **Learning** | far fewer parameters, so far less data to estimate them from
- !**Reasoning** | the sums factorise, which Act 3 uses
:::

::: reveal
::: keypoint
==All three gains come from one fact, that a missing edge is a conditional independence.==
The chain, fork and collider rules read each one off the graph.
:::
:::

::: reveal
::: small
An open path *permits* dependence but does not force it.
An arrow encodes a factorisation, not a causal effect, unless a causal reading is assumed.
:::
:::

### Check — the collider
{q: 2}

::: quiz Two independent causes point at one effect, $X \to Z \leftarrow Y$.<br>What is the relationship between $X$ and $Y$?
- Dependent, and conditioning on $Z$ makes them independent
- =Independent before conditioning, and observing $Z$ can make them dependent
- Independent, and they stay independent whatever you condition on
- Dependent, and no conditioning changes that
The collider behaves opposite to the chain and the fork. An alarm makes burglary and earthquake **compete** to explain it. News of an earthquake then lowers the belief in a burglary. The two causes become dependent once their shared effect is observed. This *explaining away* can introduce a correlation that the causes do not have.
:::

## Act 3 — reasoning with the network
{short: ACT 3, num: Act 3}

**Q3.** Inference answers questions with the network, exactly or by sampling.

### The query, and three kinds of variable
{q: 3}

::: figure.plain original-query-evidence | 810
Orange marks the query, and green marks the observed evidence.
White marks the hidden variables.
:::

$$P(B\mid D=1,C=1)$$

The query keeps $B$, fixes $D,C$ at their observed values and sums over $E,S$.\
A final step normalises the result.

::: note
Source alignment: original PDF p. 25.
:::

### Exact inference — the sum is exponential in the hidden variables
Exact inference sums the joint over the hidden variables and normalises.\
A superscript gives a value, so $b^1$ means $B=1$:

$$P(b^1\mid d^1,c^1) \;\propto\; \sum_{s}\sum_{e} P(b^1)P(s)P(e\mid b^1,s)P(d^1\mid e)P(c^1\mid e)$$

::: reveal
The sum is correct but expensive.\
It has one term per joint assignment of the hidden variables, ==exponentially many.==\
The exponential cost returns as soon as we sum.
:::

::: reveal
::: keypoint
A cheap way to store the joint is ==not a cheap way to sum over it.==
:::
:::

### A factor covers the variables in one local table

::: figure.plain original-elimination-factors | 390
Each outline groups the variables of one factor.
:::

::: keypoint
The large outline covers $E,B,S$ and is the factor $p(E\mid B,S)$.
The elimination of $E$ combines every factor that mentions $E$.
:::

::: note
Source alignment: original PDF p. 27.
:::

### Variable elimination — each sum moves past the factors without its variable
{math: compact}

A sum can move past any factor that does not mention its variable.\
The derivation does this twice:

$$\begin{aligned}
P(b^1\mid d^1,c^1)\;&\propto\;\sum_{s}\sum_{e}\;P(b^1)\,P(s)\,P(e\mid b^1,s)\,P(d^1\mid e)\,P(c^1\mid e)\\[3pt]
&=\;P(b^1)\sum_{s}\sum_{e}\;P(s)\,P(e\mid b^1,s)\,P(d^1\mid e)\,P(c^1\mid e)
&&\text{$P(b^1)$ has no $s$ and no $e$}\\[3pt]
&=\;P(b^1)\sum_{s}P(s)\,\hl{\sum_{e}\;P(e\mid b^1,s)\,P(d^1\mid e)\,P(c^1\mid e)}
&&\text{$P(s)$ has no $e$}
\end{aligned}$$

::: reveal
The value does not change, but **the number of products** does.\
The inner sum depends on $s$ alone once $b^1$ is fixed.\
It is computed once per value of $s$, not once per pair $(s,e)$.
:::

::: reveal
::: keypoint
Every rearrangement chooses ==which variable to sum out first.==
This order eliminates $e$ first and $s$ second, and the other order is equally valid.
:::
:::

::: note
Source alignment: original PDF p. 26. The source pushes the sums the other way, with
$\sum_s$ innermost; the deck sums $e$ first so that this slide, the factor slide and
the $T_8$ definition all use the same elimination order.
:::

### The same thing as tables — eliminate $E$, then $S$
{math: compact}

Each conditional distribution becomes a **factor**, a table over the variables it mentions.\
The rearrangement becomes three table operations.

$$\begin{aligned}
&\text{start}&& T_1(B)\;T_2(S)\;T_3(E,B,S)\;T_4(D,E)\;T_5(C,E)\\[2pt]
&\text{fix the evidence}&& T_1(B)\;T_2(S)\;T_3(E,B,S)\;T_6(E)\;T_7(E)
&&\text{keep only the $d^1$ row of $T_4$, the $c^1$ row of $T_5$}\\[2pt]
&\text{eliminate }E&& T_1(B)\;T_2(S)\;T_8(B,S)
&&T_8(B,S)=\textstyle\sum_e T_3(e,B,S)\,T_6(e)\,T_7(e)\\[2pt]
&\text{eliminate }S&& T_1(B)\;T_9(B)
&&T_9(B)=\textstyle\sum_s T_2(s)\,T_8(B,s)
\end{aligned}$$

::: reveal
Each elimination **multiplies every factor that mentions the variable, then sums it out**.\
The two remaining factors mention no hidden variable, so the result is normalised:

$$P(b\mid d^1,c^1)=\frac{T_1(b)\,T_9(b)}{\sum_{b'}T_1(b')\,T_9(b')}.$$
:::

::: note
Source alignment: original PDF p. 27. The numbering is the source's: $T_6,T_7$ are the
evidence-sliced versions of $T_4,T_5$, which is why the eliminations produce $T_8$ and $T_9$.
:::

### The cost of elimination — the largest table, set by the order
{math: compact}

Each elimination first **builds the product** of the factors that mention the variable.\
The product is a table over the union of their variables:

::: table center
| Step | Factors multiplied | Table built | Entries |
|---|---|---|---|
| eliminate $E$ | $T_3(E,B,S)\cdot T_6(E)\cdot T_7(E)$ | over $(E,B,S)$ | $2^3=8$ |
| eliminate $S$ | $T_2(S)\cdot T_8(B,S)$ | over $(B,S)$ | $2^2=4$ |
:::

::: reveal
The largest table has 8 entries, the size of $P(E\mid B,S)$ itself.\
Enumeration forms one term per assignment of the hidden variables.\
==That count doubles with every added hidden variable.==
:::

::: reveal
::: keypoint
The largest intermediate table depends on the **elimination order**.
The cost depends on the graph and the order, ==and finding the best order is NP-hard.==
:::
:::

::: note
Source alignment: original PDF p. 27, last two lines, promoted from a footnote because it is the thesis of Act 3. The next slide's widget shows the two counts at twenty variables. The sum is cheap only when the graph allows it. From the former Backup 1: each elimination creates a factor of size 2^k, where k is the number of variables it couples, the induced width of the ordering. A good ordering keeps every factor small, and a bad one can build a factor over most of the network. Heuristics such as min-fill and min-degree choose the order. This is the practical ceiling of exact inference and the reason sampling exists.
:::

### Elimination against enumeration — the count of operations
{fill: top}

::: widget inference-cost
Both columns compute the same number.
Enumeration forms one term per assignment, so its count doubles with each variable.
Elimination sums each hidden variable out once, so its count grows by a constant.
==Twenty variables need about ten million multiplications against 146.==
:::

::: note
At twenty variables the two answers agree to the last digit.
:::

### Generate one sample — 1/5 · Draw the battery

::: figure.plain original-sample-1 | 940
Each variable is sampled after its parents.
:::

::: keypoint
$B$ is drawn from $p(B)$.
This sample starts with $B=1$.
:::

::: note
Source alignment: original PDF p. 28.
:::

### Generate one sample — 2/5 · Draw the solar panel

::: figure.plain original-sample-2 | 940
Each variable is sampled after its parents.
:::

::: keypoint
$S$ is drawn from $p(S)$.
The two root nodes have no parents.
:::

::: note
Source alignment: original PDF p. 29.
:::

### Generate one sample — 3/5 · Draw the electrical state

::: figure.plain original-sample-3 | 940
Each variable is sampled after its parents.
:::

::: keypoint
Both parents are now known, so $E$ is drawn from $p(E\mid B=1,S=1)$.
:::

::: note
Source alignment: original PDF p. 30.
:::

### Generate one sample — 4/5 · Draw the trajectory

::: figure.plain original-sample-4 | 940
Each variable is sampled after its parents.
:::

::: keypoint
$D$ is drawn from $p(D\mid E=1)$.
A sampled outcome can be zero even when its parent is one.
:::

::: note
Source alignment: original PDF p. 31.
:::

### Generate one sample — 5/5 · Draw communication

::: figure.plain original-sample-5 | 940
Each variable is sampled after its parents.
:::

::: keypoint
$C$ is drawn from $p(C\mid E=1)$.
The row is now one complete sample from the joint.
:::

::: note
Source alignment: original PDF p. 32.
:::

### Rejection sampling — rows that disagree with the evidence are rejected

::: figure.plain original-rejection-samples | 790
Three of the nine displayed rows match $D=C=1$.
:::

::: keypoint
One of the three matching rows has $B=1$, so the estimate is $1/3$.
:::

::: note
This number is an estimate, not the exact posterior. Source alignment: original PDF p. 34, pp. 33–34.
:::

### Likelihood weighting — each row is weighted instead of rejected

::: figure.plain original-weighted-samples | 430
The red $D,C$ columns are not sampled, and the last column is the weight of each row.
:::

The waste of rejection comes from sampling $D$ and $C$, whose values are already known.\
Likelihood weighting **does not sample them** and writes $D=1$, $C=1$ into every row.

::: reveal
Each row then counts in proportion to how plausibly its $E$ produces the evidence:

$$w=\underbrace{P(D=1\mid E)}_{\text{how likely this row's }E\text{ makes }D=1}\;\cdot\;\underbrace{P(C=1\mid E)}_{\text{and }C=1}$$
:::

::: keypoint
==No row is discarded, and the vote of each row is scaled by its weight.==
:::

::: note
Source alignment: original PDF p. 35. Only $E$ appears in the weight because, by the
factorisation of Act 1, $E$ is the only parent $D$ or $C$ has. A row whose sampled E would produce D = C = 1 on its own counts fully; a row whose E makes the evidence improbable counts faintly.
:::

### Two weights — 0.72 against 0.02
{sub: two illustrative conditionals with the same evidence}

The illustrative tables give $P(D{=}1\mid E{=}1)=0.9$ and $P(C{=}1\mid E{=}1)=0.8$.\
They give $P(D{=}1\mid E{=}0)=0.1$ and $P(C{=}1\mid E{=}0)=0.2$.

$$w(E{=}1)=0.9\times0.8=0.72 \qquad\qquad w(E{=}0)=0.1\times0.2=0.02$$

::: keypoint
A row with $E=1$ explains $D=C=1$ ==thirty-six times more plausibly== than a row with $E=0$.
Both rows are kept, each with its weight.
:::

::: note
Illustrative numbers, chosen to make the contrast obvious. The source states the weight formula on p. 36 without evaluating it; the next slide does.
:::

### Three weighted draws — an estimate from the weights
{sub: three draws of B, S and E, with D and C clamped}

| $B$ | $S$ | $E$ | weight $w=P(D{=}1\mid E)P(C{=}1\mid E)$ |
|---|---|---|---|
| $1$ | $0$ | $1$ | $0.9\times0.8=0.72$ |
| $0$ | $1$ | $1$ | $0.9\times0.8=0.72$ |
| $0$ | $1$ | $0$ | $0.1\times0.2=0.02$ |

$$\widehat P(B{=}1\mid D{=}C{=}1)=\frac{0.72}{0.72+0.72+0.02}=\frac{0.72}{1.46}\approx\mathbf{0.493}.$$

::: keypoint
==Three weighted draws give the estimate 0.493.==
Three draws are far too few, so this number and the rejection estimate are both noisy.
:::

::: note
The three (B, S, E) value patterns and the weight formula follow original PDF p. 36; the illustrative $P(D\mid E)$, $P(C\mid E)$ are from the previous slide. These are fresh likelihood-weighting draws, not the rows that survived rejection: a surviving row was already selected in proportion to its likelihood, so weighting it again would count the evidence twice. Do not present 0.493 as better than 1/3; both are noisy three-sample estimates of the same posterior.
:::

### Why B, S and E carry no weight of their own
{sub: their probability is in how often they are drawn}

$B,S,E$ are drawn from $P(B)$, $P(S)$ and $P(E\mid B,S)$.\
Their probabilities already set *how many* rows carry each value.\
About one row in ten has $B=1$ when $P(B{=}1)=0.1$.

::: reveal
$D$ and $C$ are never drawn but are set to 1 in every row.\
Their probability enters **afterwards**, as a weight.\
==A sampled variable counts by frequency, and a clamped variable counts by weight.==
:::

::: keypoint
Every unsampled variable enters through the weight.
==$P(B)$, $P(S)$ and $P(E\mid B,S)$ therefore never appear inside $w$.==
:::

### The weighted vote estimates the posterior
A row $(b,s,e)$ is drawn with the **prior** probability of its unclamped part.\
Its weight is the probability of the evidence given that part:

$$\underbrace{P(b)\,P(s)\,P(e\mid b,s)}_{\text{how often the row is drawn}}\;\times\;\underbrace{P(D=1\mid e)\,P(C=1\mid e)}_{\text{its weight}}\;=\;P(b,s,e,D=1,C=1).$$

::: reveal
The frequency times the weight is the **joint probability of the row and the evidence**.\
Rejection sampling estimates the same quantity by keeping the matching rows.\
The ratio of weights cancels the constant $P(D=1,C=1)$:

$$\widehat P(B=1\mid D=C=1)=\frac{\sum_k w_k\,\mathbf 1[B_k=1]}{\sum_k w_k}\;\longrightarrow\;\frac{P(B=1,\,D=1,C=1)}{P(D=1,C=1)}.$$
:::

::: reveal
::: keypoint
Rejection and weighting estimate the same posterior.
==Weighting uses every sample, which matters most when the evidence is rare.==
:::
:::

::: note
Checked numerically on the spacecraft network with illustrative tables: the identity holds
row by row, and with 200 000 draws rejection kept 21 463 rows (89% discarded) while
weighting used all of them; both landed on the exact posterior to three decimals. The
next slide is the case weighting still handles badly — a rare cause.
:::

### Rare causes — weighting can still miss them
{sub: an exact posterior against rare prior draws}

::: figure.plain original-rare-cause | 930
A rare cause $C$ can have posterior probability 0.5 after observing $D=1$.
Here $C$ and $D$ are a new two-node example, not the satellite's nodes.
:::

Likelihood weighting still proposes $C=1$ with probability 0.001.\
A run of 1,000 draws misses it entirely with probability $0.999^{1000}\approx0.368$.

::: keypoint
A run with no $C=1$ sample estimates zero.
The failure is in the sampling, not in the model.
:::

::: note
Source alignment: original PDF p. 36.
:::

### Intractable exact inference — two sampling methods
::: cols
::: col Direct sampling, with rejection
Variables are drawn in topological order.\
Each draw uses $p(x_i \mid \mathrm{pa}_i)$.\
Only the runs that match the evidence are counted.

Three of nine samples show $d^1, c^1$.\
One of those has $b^1$:
$$\hat P(b^1 \mid d^1,c^1) = 1/3$$

**The flaw.** Unlikely evidence discards almost every sample.
:::
::: col.accent Likelihood weighting, and its flaw
Evidence variables are clamped to their values.\
Each one multiplies the weight by $P(x_i \mid \mathrm{pa}_i)$.

**The flaw.** A rare cause is still drawn from its prior.\
The previous slide's run reports ==0 for an answer of 0.5.==
:::
:::

::: reveal
::: small
**Gibbs sampling** redraws each variable from its conditional given the current values of all others.
Its samples approach the posterior under suitable conditions.
A finite burn-in gives no guarantee.
:::
:::

::: note
The rare-cause example: C → D with p(c¹) = 0.001, p(d¹ | c¹) = 0.999 and p(d¹ | c⁰) = 0.001, so the exact posterior p(c¹ | d¹) is 0.5. Gibbs sampling needs irreducibility and good mixing; it can mix arbitrarily slowly. Approximate inference is not a shortcut: it trades the exponential cost for a second set of failure modes. From the former Backup 2: the normalised weighted estimator is biased at finite sample sizes but consistent under suitable support conditions, and rare important samples make convergence slow.
:::

### Check — storage cost and inference cost
{q: 3}

::: quiz Every node of a network has at most three parents, so the model is a few hundred numbers.<br>What does that guarantee about the cost of exact inference?
- It is linear in the number of nodes
- It is at worst quadratic in the number of nodes
- =Nothing in general, because the cost follows the elimination order, not the storage
- Inference is always cheaper than storage, since it never builds the full joint
Cheap storage and a cheap **sum** are different problems.<br>Exact inference is NP-hard in general.<br>Its cost is set by the largest intermediate factor that elimination builds.<br>A sparse-looking graph can still force a large factor, and the elimination order sets its size.
:::

### Hybrid networks — a table is not the only local model

The aircraft network has a continuous **wing span** $W$ and **radar cross section** $C$.\
Its **military type** $M$ and **detection** $D$ are binary.

$$p(w,m,c,d)=p(w)\,p(m)\,p(c\mid w,m)\,p(d\mid c).$$

| Node | Local model | Meaning |
|---|---|---|
| $W$ | $\mathcal N(\mu_W,\sigma_W^2)$ | distribution of wing spans |
| $M$ | Bernoulli probability $\theta$ | frequency of the aircraft type |
| $C\mid W,M=m$ | $\mathcal N(a_mW+b_m,\sigma_m^2)$ | one regression per type |
| $D\mid C$ | $1/(1+e^{-(C-c_0)/b})$, $b>0$ | detection rises with the cross section |

::: keypoint
The **graph factorisation stays the same**.
Inference sums discrete hidden variables and integrates continuous ones.
:::

::: note
Non-Gaussian factors can require approximate inference. Source alignment: original PDF pp. 39–42.
:::

### A continuous root — wing span

::: figure.plain original-hybrid-wing | 1000
The graph stays fixed while the highlighted local model changes.
:::

::: keypoint
The root $W$ has a Gaussian density.
A continuous variable has no finite table.
:::

::: note
Source alignment: original PDF p. 39.
:::

### A discrete root — aircraft type

::: figure.plain original-hybrid-type | 1000
The graph stays fixed while the highlighted local model changes.
:::

::: keypoint
The root $M$ is binary.
One Bernoulli parameter specifies its local distribution.
:::

::: note
Source alignment: original PDF p. 40.
:::

### A conditional Gaussian — radar cross section

::: figure.plain original-hybrid-radar | 1000
The graph stays fixed while the highlighted local model changes.
:::

::: keypoint
The node $C$ depends on wing span and type.
Each type selects its own linear Gaussian regression.
:::

::: note
Source alignment: original PDF p. 41.
:::

### A binary observation — detection probability

::: figure.plain original-hybrid-detection | 700
The graph stays fixed while the highlighted local model changes.
:::

::: keypoint
The node $D$ is binary.
Its probability changes smoothly with the continuous cross section $C$.
:::

::: note
Source alignment: original PDF p. 42.
:::

### Naive Bayes — classification is posterior inference
{sub: A familiar use of the same graph}

::: cols
::: col
::: figure.plain original-naive-bayes | 260
One class node points to many observed features.
:::
:::
::: col
The features are conditionally independent given the class $C$:

$$P(C=c\mid o_{1:n})\propto P(C=c)\prod_iP(o_i\mid C=c).$$
:::
:::

An illustrative problem has two classes and two features:

| Class | Prior × first-feature likelihood × second-feature likelihood | Unnormalised score |
|---|---|---|
| $A$ | $0.4\times0.8\times0.5$ | $0.16$ |
| $B$ | $0.6\times0.2\times0.5$ | $0.06$ |

The posterior is $P(A\mid o_1,o_2)=0.16/0.22\approx0.727$.\
Equal misclassification costs choose $A$.

::: keypoint
“Naive” describes the **conditional-independence assumption**.
It does not mean that the observed features are marginally independent.
:::

::: note
Source alignment: original PDF p. 43.
:::

## Learning a model from data
{short: LEARNING}

Learning estimates the local tables and the graph from observations.

### Learning the tables — Lecture 2 at every node
{sub: parameter learning, with the graph fixed}

Complete discrete data is counted per node and per configuration of its parents:

$$\hat p(X_i=k\mid\mathrm{pa}_i=j)=\frac{N_{ijk}}{\sum_{k'}N_{ijk'}}.$$

The alarm sounds for 8 of 10 faulty machines and for 18 of 90 healthy machines.

| Conditional row | MLE | Posterior mean with a separate Beta(1,1) prior |
|---|---|---|
| $P(A=1\mid F=1)$ | $8/10=0.8$ | $9/12=0.75$ |
| $P(A=1\mid F=0)$ | $18/90=0.2$ | $19/92\approx0.207$ |

::: keypoint
A Bayesian network gives **many small estimation problems**.
Missing or latent variables make inference part of learning.
:::

::: note
Source alignment: original PDF p. 44.
:::

### Learning the graph — candidate graphs are compared by their evidence
{sub: structure learning}

Unknown arrows make the graph $G$ part of the model, with its parameters $\theta$:

$$P(G\mid D)\propto P(G)\underbrace{\int p(D\mid\theta,G)p(\theta\mid G)\,d\theta}_{p(D\mid G)\text{, the model evidence}}.$$

::: flow
- **Propose a graph** | add, remove or reverse an edge in a DAG
- **Score it** | prior preference and fit averaged over parameters
- **Compare** | keep the better graph and search on
:::

A check of every DAG is usually impractical.\
Search can stop at a local solution.\
Different graphs can encode the same observational independences.

::: keypoint
Inference targets variables, parameter learning targets tables, and structure learning targets arrows.
An observational graph alone does not establish causality.
:::

::: note
Source alignment: original PDF p. 45.
:::

## Tracking a hidden state through time
{short: FILTERING}

A filter predicts with the transition model and updates with each new observation.

### A dynamic Bayesian network — one local structure, repeated

::: figure.plain original-dynamic-network | 790
Input, hidden state and observation stay in three aligned rows.
:::

::: keypoint
The horizontal arrows carry the state forward.
Vertical and curved arrows act within one time step.
:::

::: note
Source alignment: original PDF p. 47.
:::

### The same graph, unrolled through time
The variables can carry a time index.\
The same machinery then models a system that evolves.

$$P(S_1,\dots,S_T) = P(S_1)\prod_{t=2}^{T} P(S_t \mid S_{1:t-1}) \quad\xrightarrow{\ \text{two assumptions}\ }\quad P(S_1)\prod_{t=2}^{T}P(S_t\mid S_{t-1})$$

::: cols
::: col 1 · The Markov assumption
$$P(S_t \mid S_1,\dots,S_{t-1}) = P(S_t \mid S_{t-1})$$

==The future is conditionally independent of the past given the present==, $S_{t+1} \perp S_{1:t-1} \mid S_t$.\
The graph is a chain.
:::
::: col.accent 2 · The stationarity assumption
$$P(S_{t+1}{=}s'\mid S_t{=}s) = P(S'{=}s'\mid S{=}s) \;\; \forall t$$

One transition table serves every time step, instead of $T$ tables.
:::
:::

::: reveal
::: small
Lecture 7 opens by *assuming* both.
The Markov property is a conditional independence, and stationarity shares one table across time.
:::
:::

### Markov order — how many past states the arrows reach

::: figure.plain original-full-history | 660
A state may depend on the whole past when nothing is assumed.
:::

::: figure.plain original-markov-orders | 990
A first-order chain and a second-order chain stand side by side.
:::

::: keypoint
A first-order model keeps only the previous state. A second-order model keeps the previous two.
:::

::: note
Source alignment: original PDF p. 49, p. 50.
:::

### Fit a transition matrix — count where each state goes

The source writes $M_{ij}=P(S_{t+1}=i\mid S_t=j)$.\
**Column $j$ is the distribution of the next state given the current state $j$.**

::: figure.plain original-transition-counts | 880
Three of five departures from state 1 go to state 3, so $\hat M_{31}=\hat\theta_{3\mid1}=3/5$.
:::

$N_{ij}$ counts the moves from $j$ to $i$, so $\hat M_{ij}=N_{ij}/\sum_kN_{kj}$.\
The sequence $A,A,B,A,B,B$ gives $N_{AA}=1$, $N_{BA}=2$, $N_{AB}=1$, $N_{BB}=1$.

$$\hat M=\begin{bmatrix}1/3&1/2\\2/3&1/2\end{bmatrix},\qquad p_{t+1}=\hat M p_t.$$

A start at $A$ gives $p_t=[1,0]^\top$ and the next-state probabilities $[1/3,2/3]^\top$.

::: keypoint
The counts are **model learning** from a trajectory.
Prediction with $p_{t+1}=Mp_t$ is a separate step that uses the estimated matrix.
:::

::: note
Source alignment: original PDF p. 53.
:::

### Predict a marginal — collect probability from every predecessor

::: figure.plain original-markov-marginal | 690
Each blue arrow contributes transition probability times previous-state probability.
:::

$$P(S_t=i)=\sum_j P(S_t=i\mid S_{t-1}=j)P(S_{t-1}=j),\qquad p_t=Mp_{t-1}.$$

::: keypoint
The marginal of state $i$ adds all routes into it.
A stationary distribution is one that this update leaves unchanged.
:::

::: note
Source alignment: original PDF p. 52.
:::

### A stationary model need not start in a stationary distribution
{sub: two uses of “stationary” are separate}

**Time-homogeneous transitions** use the same matrix $M$ at each step.\
A **stationary distribution** is a probability vector with $Mp_\infty=p_\infty$.

A separate illustrative two-state model has

$$M=\begin{bmatrix}0.9&0.2\\0.1&0.8\end{bmatrix},\qquad p_\infty=\begin{bmatrix}2/3\\1/3\end{bmatrix}.$$

The start $p_0=[1,0]^\top$ gives $p_1=[0.9,0.1]^\top$ and $p_2=[0.83,0.17]^\top$.\
The marginal changes even though $M$ stays fixed.

::: keypoint
A finite, irreducible, aperiodic chain converges to its unique stationary distribution.
A general Markov chain need not converge.
:::

::: note
Source alignment: original PDF p. 52.
:::

### State transitions — a graph of possible next states

::: figure.plain original-state-transition | 930
These four nodes are state values, not four time steps.
:::

::: keypoint
$X_2$ moves to $X_3$ with probability 0.4 and to $X_4$ with probability 0.6.
The outgoing probabilities sum to one.
:::

::: note
Source alignment: original PDF p. 55.
:::

### Hidden Markov models — four questions
{sub: the same hidden states, different information sets}

::: figure.plain original-hmm | 640
Blue arrows are transitions, red arrows are emissions, and grey nodes are observed.
:::

| Question | Target | What the answer uses |
|---|---|---|
| Filtering | $p(x_t\mid y_{1:t})$ | observations available now |
| Prediction | $p(x_{t+h}\mid y_{1:t})$ | current belief, propagated into the future |
| Smoothing | $p(x_t\mid y_{1:T})$, $t<T$ | later observations to revise the past |
| Sequence likelihood / best hidden path | $p(y_{1:T})$ / $\argmax_{x_{1:T}}p(x_{1:T}\mid y_{1:T})$ | model comparison / Viterbi decoding |

::: note
Source alignment: original PDF pp. 54–61, p. 54.
:::

### Filtering — the belief about the present

::: figure.plain original-hmm-filtering | 780
$p(x_t\mid y_{1:t})$ · original observation shading and target highlights.
:::

::: keypoint
The orange node is the current target.
The grey observations up to now are used, and the future observation is unknown.
:::

::: note
Source alignment: original PDF p. 56.
:::

### Prediction — the belief beyond the last observation

::: figure.plain original-hmm-prediction | 780
$p(x_t\mid y_{1:s}),\ t>s$ · original observation shading and target highlights.
:::

::: keypoint
The observations stop at $s$.
The transitions carry the current belief forward to the orange future node.
:::

::: note
Source alignment: original PDF p. 57.
:::

### Smoothing — later evidence revises the past

::: figure.plain original-hmm-smoothing | 780
$p(x_t\mid y_{1:u}),\ t<u$ · original observation shading and target highlights.
:::

::: keypoint
The target stays at $t$, and the grey observations extend to $u$.
Later measurements revise the belief about earlier states.
:::

::: note
Source alignment: original PDF p. 58.
:::

### Decoding — the most probable hidden path

::: figure.plain original-hmm-viterbi | 780
$\argmax_{x_{1:u}}p(x_{1:u}\mid y_{1:u})$ · original observation shading and target highlights.
:::

::: keypoint
All hidden nodes are targets together.
The most probable path need not join the best guesses at each time.
:::

::: note
Source alignment: original PDF p. 60.
:::

### Filtering — Bayes' rule, once per time step
A **hidden Markov model** has a hidden chain $X_{t-1}\to X_t$ and an observed emission $X_t \to Y_t$.\
*Filtering* computes the belief about now from everything seen so far:

$$P(x_t\mid y_{1:t}) \;\propto\; \underbrace{P(y_t\mid x_t)}_{\hl{\text{corrector}}}\sum_{x_{t-1}} \underbrace{P(x_t\mid x_{t-1})\,P(x_{t-1}\mid y_{1:t-1})}_{\hl{\text{predictor}}}$$

::: reveal
The recursion is Lecture 2's update, run once per time step.\
The dynamics turn yesterday's posterior into today's ==prior.==\
Today's measurement is the ==likelihood==, and the product is today's posterior.\
A linear chain with Gaussian noise keeps every term Gaussian, which gives the **Kalman filter**.
:::

### One filtering step — predict, observe, normalise
{sub: a two-state machine, healthy or faulty}

Yesterday's posterior fault probability is $0.2$.\
A fault persists with probability $0.8$, and a healthy machine develops a fault with probability $0.1$.

**Prediction of today's state:**

$$P(F_t)=0.8(0.2)+0.1(0.8)=0.24.$$

An alarm from a different sensor then occurs, with $P(A_t\mid F_t)=0.9$ and $P(A_t\mid\neg F_t)=0.1$.

**Correction with the observation:**

$$P(F_t\mid A_t)=\frac{0.9(0.24)}{0.9(0.24)+0.1(0.76)}\approx0.740.$$

::: keypoint
The transition moves 0.20 to 0.24, and the measurement moves 0.24 to 0.74.
==The corrected belief starts the next time step.==
:::

### Temperature thread — infer a hidden heater mode
{sub: predict first, then calculate}

The heater is good, $G$, or weak, $W$, with $P(G)=0.6$.\
The next mode is good with $P(G'\mid G)=0.9$ and $P(G'\mid W)=0.3$.\
A warm reading has likelihood 0.8 under $G'$ and 0.2 under $W'$.

**Predict:** What is the probability of the good mode before the reading?\
Does a warm reading raise or lower it?

::: reveal
**Calculate and check.** The prediction is $P(G')=0.9(0.6)+0.3(0.4)=0.66$.\
A warm reading gives

$$P(G'\mid\text{warm})=\frac{0.8(0.66)}{0.8(0.66)+0.2(0.34)}=\frac{132}{149}\approx0.886.$$
:::

::: keypoint
Prediction uses the transition table, and updating uses the observation likelihood.
The two tables have different jobs.
:::

### Try it — the next reading is cool
{sub: write an answer before the reveal}

The predicted probabilities stay 0.66 and 0.34.\
The reading is now “cool”, the complement of “warm”.\
Its likelihoods are 0.2 under $G'$ and 0.8 under $W'$.\
Calculate the new posterior.

::: reveal
**Check your answer.** $P(G'\mid\text{cool})=0.132/(0.132+0.272)=33/101\approx\mathbf{0.327}$.\
The calculation starts from the prediction, not from the warm-reading posterior.
:::

::: keypoint
A changed condition changes only some factors, and those must be identified.
Evidence from another scenario must not be reused.
:::

### An input-output HMM — actions enter the chain

::: figure.plain original-iohmm | 610
$A_t$ affects both the transition and the observation.
:::

::: keypoint
The figure is the source's input-output HMM.
The choice of inputs becomes a decision problem only with utilities and an information order.
:::

::: note
Source alignment: original PDF p. 62.
:::

### Continuous time series — regression becomes a transition model
{sub: discrete time, continuous state}

::: figure.plain original-ar-graph | 500
Lagged observations point to the next value.
:::

An AR($L$) model uses the last $L$ values as regression features:

$$x_t=a^\top h_t+\epsilon_t,\quad h_t=[x_{t-1},\ldots,x_{t-L}]^\top,\quad\epsilon_t\sim\mathcal N(0,\sigma^2).$$

Lecture 2's regression now specifies a **transition model**.\
Gaussian MLE still minimises $\sum_t(x_t-a^\top h_t)^2$.

::: keypoint
AR(2) is first-order Markov in $[x_t,x_{t-1}]$, not in $x_t$ alone.
**The state must keep the information needed for prediction.**
:::

::: note
Source alignment: original PDF pp. 63–67.
:::

### Changing coefficients — a hidden process above the observations

::: figure.plain original-varying-coefficients | 780
The upper coefficient chain drives the lower autoregressive observations.
:::

::: keypoint
A changing coefficient is a hidden state to infer.
It differs from one fixed regression coefficient.
:::

::: note
Source alignment: original PDF p. 68.
:::

### A changing time-series model — coefficients or variance
{sub: extensions of the AR model}

| What changes | A model for the change | Interpretation |
|---|---|---|
| AR coefficients | $a_t=a_{t-1}+\eta_t$, $x_t=h_t^\top a_t+\epsilon_t$ | slowly changing coefficients as hidden states |
| Variance, ARCH | $\sigma_t^2=\omega+\sum_i\alpha_i\epsilon_{t-i}^2$ | large recent residuals predict more variability |
| Variance, GARCH | $\sigma_t^2=\omega+\sum_i\alpha_i\epsilon_{t-i}^2+\sum_j\beta_j\sigma_{t-j}^2$ | past variance also persists |

A changing coefficient, a changing state and changing noise are **different modelling choices**.

::: keypoint
Bayesian updating estimates only the quantities that the model lets vary.
A fixed model does not adapt to every kind of change.
:::

::: note
The variance models need $\omega>0$ and nonnegative coefficients; stationarity needs further restrictions. Source alignment: original PDF pp. 68–70.
:::

### Changing variance — ARCH and GARCH side by side

::: figure.plain original-arch-garch | 1030
The upper row models the variance explicitly.
:::

::: keypoint
ARCH uses past squared residuals.
GARCH also carries the past conditional variance forward.
:::

::: note
Source alignment: original PDF p. 70.
:::

### A continuous hidden state — the same two-row picture

::: figure.plain original-kalman-model | 990
The source writes the emission matrix as $B_t$ and gives the noises means.
The state-space slide writes $C$ and uses zero-mean noises.
:::

::: keypoint
The graph still separates transitions and measurements.
Linear equations and Gaussian noise let a mean and a covariance replace the probability table.
:::

::: note
Source alignment: original PDF p. 71.
:::

### Kalman filtering — the mean and the covariance carry the belief
{sub: the source names the mean f and the covariance F}

::: figure.plain original-kalman-update | 1040
The old Gaussian belief becomes a new Gaussian belief after prediction and measurement correction.
:::

The update carries **where the state is likely to be** and **how uncertain that estimate is**.\
The next slide writes them as $m_t$ and $P_t$.

::: keypoint
The whole posterior changes.
Linear Gaussian assumptions represent it by its mean and covariance alone.
:::

::: note
Source alignment: original PDF p. 73.
:::

### Linear Gaussian state space — the Kalman version of the same update
{sub: Transition and observation are different models}

$$x_t=Ax_{t-1}+w_t,\qquad y_t=Cx_t+v_t,\qquad w_t\sim\mathcal N(0,Q),\quad v_t\sim\mathcal N(0,R).$$

A Gaussian initial belief and independent Gaussian noises keep the posterior Gaussian.\
The filter tracks its mean and covariance instead of a table.

| Stage | Calculation |
|---|---|
| Predict state | $m_t^-=Am_{t-1}$, $P_t^-=AP_{t-1}A^\top+Q$ |
| Weight the measurement | $K_t=P_t^-C^\top(CP_t^-C^\top+R)^{-1}$ |
| Correct belief | $m_t=m_t^-+K_t(y_t-Cm_t^-)$, $P_t=(I-K_tC)P_t^-$ |

The scalar case $m^-=10$, $P^-=4$, $C=1$, $R=1$ and $y=12$ gives $K=0.8$, **$m=11.6$ and $P=0.8$**.

::: keypoint
The Kalman filter runs **predict, observe, update**, like the discrete fault example.
Gaussian conditioning puts those steps in closed form.
:::

::: note
Source alignment: original PDF pp. 71–73.
:::

## Act 4 — from belief to decision
{short: ACT 4, num: Act 4}

**Q4.** Decision and utility nodes turn the network into a model that chooses actions.

### A decision network — chance, decision and utility nodes
{q: 4}

::: figure.plain original-decision-network | 605
Circles are chance nodes, squares are decisions and diamonds are utilities.
A dashed blue arrow marks information known before the choice.
:::

::: keypoint
The dashed arrow says that the result of the first test, $O^1$, is known before treatment $T$ is chosen.
:::

::: note
Source alignment: original PDF pp. 75 and 83.
:::

### Utility — a number for comparing outcomes
Probabilities describe **how likely** outcomes are.\
Utilities describe **how desirable** they are to the decision maker.

::: cols c2
::: col A certain outcome
Outcome $s$ receives a utility $U(s)$.\
A higher utility is preferred.\
The units can be profit, comfort or a stated mix of objectives.
:::
::: col.accent An uncertain outcome
The expected-utility model values an action with outcome probabilities $p_i$ by

$$\mathrm{EU}(a)=\sum_i p_iU(s_i).$$
:::
:::

::: keypoint
==A decision node averages utilities under the belief and takes the best action.==
The same operation over many stages is the Bellman equation of Lecture 7.
:::

::: small
Utility need not equal money.
A concave utility of money represents risk aversion.
:::

### Utility curves — the same money can have different value

::: figure.plain original-utility-curves | 1010
Two utility shapes are drawn over losses and gains.
:::

::: keypoint
The blue curve bends down over gains and is risk averse there.
The red curve bends up over gains and is risk seeking there.
Decisions compare expected utility, not expected money.
:::

::: note
Source alignment: original PDF p. 80.
:::

### Utility is not money — the source's lottery example
{sub: probabilities describe beliefs, and utilities describe preferences}

Lottery **A pays 1 dollar for sure**.\
Lottery **B pays 100 dollars with probability 0.01** and nothing otherwise.\
Both have expected money of 1 dollar.

| Utility of money $m\ge0$ | $\mathbb E[U(A)]$ | $\mathbb E[U(B)]$ | Preferred |
|---|---|---|---|
| $U(m)=\sqrt m$ | $1$ | $0.01(10)=0.1$ | A: risk averse |
| $U(m)=m$ | $1$ | $0.01(100)=1$ | indifferent: risk neutral |
| $U(m)=m^2$ | $1$ | $0.01(10\,000)=100$ | B: risk seeking |

The same average money gives three different decisions, and the shape of $U$ decides.

::: keypoint
The choice uses ==$\mathbb E[U(M)]$, which need not equal $U(\mathbb E[M])$.==
The utility function is part of the model and must be stated before a comparison.
:::

::: note
Source alignment: original PDF pp. 77–80.
:::

### Utility factorisation — one large function or several small ones

::: figure.plain original-additive-utility | 1010
One diamond with many parents stands against separate utility diamonds.
:::

::: keypoint
Additivity is an assumption about preferences.
It does not say that the random variables are independent.
:::

::: note
Source alignment: original PDF p. 81.
:::

### Several consequences — additive utility is an assumption
{sub: collision avoidance}

The source's example has horizontal closeness $H$, vertical closeness $V$ and an alarm $A$.

$$U(h,v,a)=U_{\mathrm{separation}}(h,v)+U_{\mathrm{alarm}}(a).$$

The first term scores unsafe separation, and the second scores the alarm cost.\
This **additive preference assumption** is separate from independence of the random variables.

| Utility over $n$ binary variables | Entries to specify |
|---|---|
| Arbitrary joint utility $U(x_1,\ldots,x_n)$ | $2^n$ |
| Additive utility $\sum_i U_i(x_i)$ | $2n$ |

::: keypoint
Probability factorisation makes beliefs manageable, and utility factorisation makes preferences manageable.
Both gain simplicity through explicit modelling assumptions.
:::

::: note
Source alignment: original PDF pp. 81–82.
:::

### Collision avoidance — safety and alarm cost in one picture

::: figure.plain original-collision-utility | 750
The joint alarm and collision utility is on the left.
The additive parts are on the right.
:::

::: keypoint
Unsafe separation contributes $U^1(h,v)=U_{\mathrm{separation}}(h,v)$, and an alarm contributes $U^2(a)=U_{\mathrm{alarm}}(a)$.
The two are added only when that preference model is intended.
:::

::: note
Source alignment: original PDF p. 82.
:::

### Maximum expected utility — average the outcomes, then choose
The expected utility of action $a$ after observation $o$ combines the belief with the value of each outcome:

::: figure.plain original-expected-utility | 630
Green supplies the probability, and red supplies the utility.
:::

$$a^*=\argmax_a\mathrm{EU}(a\mid o).$$

::: keypoint
**The decision averages the outcomes and then chooses the best action.**
:::

::: note
The Bayesian network supplies probabilities, and the utility function supplies values. Source alignment: original PDF p. 79.
:::

### The treatment diagram — two actions compared
{sub: the source's utility table, used for a decision}

$p=P(D=1\mid O^1)$ is the disease probability after the test.\
The graph supplies $p$, and the utility table supplies the consequences.

| Choose | Healthy: $D=0$ | Diseased: $D=1$ | Expected utility |
|---|---|---|---|
| No treatment | 0 | $-10$ | $-10p$ |
| Treatment | $-1$ | $-1$ | $-1$ |

::: keypoint
Treatment is better when $-1>-10p$, that is when **$p>0.1$**.
At $p=0.1$ the two actions tie.
:::

### The PhD decision — cost and benefit through the graph

::: figure.plain original-phd-network | 1020
Education changes both the study cost and the income distribution.
:::

::: keypoint
Education $E$ is chosen first, and the prize $P$ and income $I$ are averaged.
The study cost $U_C$ and the income benefit $U_B$ are then added.
:::

::: note
Source alignment: original PDF p. 91, pp. 90–91.
:::

### The PhD decision — the PhD wins by about 20 000
{sub: Example 3.4 · a decision network with numbers}

::: cols
::: col The network
The **decision** is $E$, a PhD or no PhD.\
The **chance** nodes are the prize $P$ and the income $I$.\
The **utility** nodes are the cost $U_C$ and the benefit $U_B$.

A PhD costs $U_C=-50\,000$.\
Low, average and high income are worth $U_B=100\,000$, $200\,000$ and $500\,000$.

| $p(I\mid E,\text{no prize})$ | low | average | high |
|---|---|---|---|
| PhD | 0.1 | 0.5 | 0.4 |
| no PhD | 0.2 | 0.6 | 0.2 |
:::
::: col.accent The computation
$$U(E) = \sum_{I,P} p(I\mid E,P)\,p(P\mid E)\big[U_C(E)+U_B(I)\big]$$

$$U(\text{do PhD}) = \hl{260\,174}$$
$$U(\text{no PhD}) = \hl{240\,000}$$

==Almost none of the margin comes from the prize.==\
A PhD raises the chance of high income from 0.2 to 0.4.
:::
:::

::: note
The graph: E → P, {E, P} → I, E → U_C, I → U_B. The prize probability is 0.001 with a PhD and 10⁻⁷ without; with the prize, income is low, average or high with probability 0.01, 0.04, 0.95 for either choice. The PhD without the prize gives 310 000 − 50 000 = 260 000, and the prize adds 0.001 × (484 000 − 310 000) = 174. The shift of high income from 0.2 to 0.4 is worth more than the 50 000 the PhD costs.
:::

### The PhD decision — expected utility per action
{fill: top}

::: widget influence-diagram
The network gives $p(I,P\mid E)$, and the utility nodes give the values.
The sum gives $\mathrm{EU}$ for the chosen action.
==The second decision reverses the recommendation.==
:::

### A start-up decision — the information arrow sets the order

::: figure.plain original-startup-network | 1020
The dashed edge says that the prize is known before the start-up decision.
:::

::: keypoint
The order is $E\prec P\prec S\prec I$.
The income parents change to $S$ and $P$, so the income model is different.
:::

::: note
Source alignment: original PDF p. 93, pp. 92–93.
:::

### A start-up option and a new income model — the decision reverses
{sub: Example 3.5 · PhD and start-ups}

::: cols
::: col What changes
A second decision $S$ founds a start-up at utility $-200\,000$.\
The edge $P \dashrightarrow S$ makes the prize known before $S$.\
==Income now depends on $S$ and $P$, not on $E$.==

$$\begin{aligned}
U(E)&=U_C(E)+\sum_P p(P\mid E)\\
&\quad\hl{\max_S}\Big[U_S(S)+\sum_I p(I\mid S,P)U_B(I)\Big].
\end{aligned}$$
:::
::: col.accent What happens
$$U(\text{do PhD}) = \hl{190\,195}$$
$$U(\text{no PhD}) = \hl{240\,000}$$

**The best decision is no PhD.**\
“No start-up” wins the inner $\max$ in every branch.

The new income model has ==reversed the decision.==\
The PhD's only route to income is the 0.001 prize chance.
:::
:::

::: reveal
::: small
The model changed, not only the option set.
An added option in an unchanged problem cannot reduce the maximum expected utility.
:::
:::

### The value of information — the gain from deciding after a look
A decision that can wait may gain from an observation first.\
$\mathrm{EU}^{*}(o) = \max_a \mathrm{EU}(a\mid o)$ is the value of the best decision given $o$.\
A new observation is worth

$$\mathrm{VOI}(O^{\text{new}}\mid o) = \Big(\sum_{o^{\text{new}}} P(o^{\text{new}}\mid o)\,\mathrm{EU}^{*}(o^{\text{new}}, o)\Big) \;-\; \mathrm{EU}^{*}(o)$$

::: reveal
The value is the expected gain of the *better decision* the observation allows.\
It is nonnegative when the observation can be ignored.\
The formula leaves out the ==cost of the observation.==
:::

::: reveal
::: small
Lecture 4 meets the same question in the **acquisition function** of Bayesian optimisation.
The knowledge gradient measures the gain in the value of the final recommendation.
Expected improvement measures the gain over the incumbent, which is a different objective.
:::
:::

### The value of information — a maintenance example
{sub: illustrative utilities}

A machine is faulty with probability $0.2$.\
Running earns 10 when it is healthy and $-30$ when it is faulty, and stopping earns 0.

::: cols c2
::: col A decision without a test
$$\mathrm{EU}(\text{run})=0.8(10)+0.2(-30)=2.$$

Running beats stopping, so the best expected utility is **2**.
:::
::: col.accent A perfect test first
A healthy machine runs, and a faulty one stops.

$$\mathrm{EU}(\text{test then decide})=0.8(10)+0.2(0)=8.$$

The information is worth $8-2=\mathbf6$ before the test's cost.
:::
:::

::: keypoint
==Information has value because it can change the action.==
A test that costs 7 is not worth buying, and a test that costs 3 gains 3.
:::

### Sequential decisions — average, observe, then choose again

::: figure.plain original-sequential-decisions | 650
Decisions sit above the states and utilities below them.
Later decisions are still pending.
:::

::: keypoint
The choice of $d_1$ averages over the uncertain $x_2$, and $d_2$ is chosen once $x_2$ is known.
The order of sums and maxima follows the order of information.
:::

::: note
Source alignment: original PDF p. 87.
:::

### Many decisions — sums and maxima in the order of information
{fill: top}

One decision $D$ with evidence $e$ has

$$\mathrm{EU}(d\mid e) = \sum_x p(x\mid d, e)\,U(d,x), \qquad \mathrm{MEU}(e) = \max_d \mathrm{EU}(d\mid e).$$

The ordering $\mathcal{X}_0 \prec D_1 \prec \cdots \prec D_n \prec \mathcal{X}_n$ gives the first decision the value

$$U(d_1\mid x_0) = \sum_{\mathcal{X}_1}\max_{D_2}\cdots\sum_{\mathcal{X}_{n-1}}\max_{D_n}\sum_{\mathcal{X}_n}\ \prod_{i\in\mathcal{L}} p\big(x_i\mid \mathrm{pa}(x_i)\big)\ \sum_{j\in\mathcal{T}} U_j\big(\mathrm{pa}(u_j)\big).$$

$\mathcal{X}_i$ holds the chance variables revealed after $D_i$ and before $D_{i+1}$.\
$\mathcal{L}$ holds all chance variables, and $\mathcal{T}$ holds the utility variables.

::: keypoint
A state moved by each decision and a reward per step turn $\mathrm{MEU}$ into the value function $V^{*}$.
The alternating $\sum\max$ becomes the dynamic-programming recursion of Lecture 7.
:::

::: note
The translation: let each decision move a state, $p(x_{t+1}\mid x_t,d_t)$, and let utility accumulate as a per-step reward $\sum_t u(x_t)$. Then MEU becomes $V^*$, and $\argmax_d \mathrm{EU}$ becomes the Bellman optimality operator. Lecture 7 adds a discount factor and an infinite horizon; Lecture 8 removes $p$ and estimates the expectation from samples.
:::

### From an influence diagram to an MDP — the extra assumptions
A sequential influence diagram records **what is known before each decision**.\
The best remaining value, with additive utility and the observed history $h_t$, is

$$V_t(h_t)=\max_{a_t}\mathbb E\big[r_{t+1}+V_{t+1}(h_{t+1})\mid h_t,a_t\big],\qquad V_T=0.$$

Here $r_{t+1}$ is the utility gained by the action at step $t$.

::: cols
::: col A fully observed Markov state
A state $s_t$ that holds everything relevant to the next step replaces the history.\
The result is the finite-horizon MDP recursion of Lecture 7.
:::
::: col.accent A hidden physical state
An observation may not be a sufficient state.\
The belief $b_t(s)=P(s_t=s\mid h_t)$ then serves as the state, and filtering computes it.
:::
:::

::: keypoint
Both **choose an action, average the unknown outcomes, and choose again with new information**.
A time index alone does not turn an influence diagram into a fully observed MDP.
:::

### Check — sums and maxima in an influence diagram
{q: 4}

::: quiz An influence diagram adds decision and utility nodes to the network.<br>Which two operations alternate in its evaluation?
- Maximising over chance nodes and summing over decision nodes
- Summing over both, weighted by utility
- Maximising over both, in topological order
- =Summing over chance nodes and maximising over decision nodes
The evaluation **averages** over what the agent cannot control and **maximises** over what it can.<br>The order follows the arrival of information.<br>The alternating $\sum \max \sum \max$ is the structure of the Bellman equation.<br>Lecture 7 adds a Markov state, a transition model and a return to make it an MDP recursion.
:::

## Closing
{short: CLOSING}

The closing summarises the lecture and names the two lectures that build on it.

### Lecture 3 hands on structured belief with decision and utility nodes
::: table center
|   | Model-based | Data-driven |
|---|---|---|
| **Static, single** | optimisation *(Lec 1 ✓)* | Bayesian statistics *(Lec 2 ✓)* → ==Bayesian networks *(Lec 3 ✓)*== → Lec 4 |
:::

::: reveal
A graph now represents the belief over a whole system.\
The missing edges give its independences.\
Elimination or sampling answers its questions.\
==Decision and utility nodes attach actions and values to it.==
:::

::: reveal
::: cols
::: col Lecture 4: belief about a function
A Gaussian process gives consistent Gaussian distributions over function values.\
A Bayesian optimiser uses that uncertainty to choose measurements.
:::
::: col.accent Lecture 7: decisions through time
The decision network unrolls into a sequence of decisions.\
The utility node becomes a reward per step.\
$\argmax_a \mathrm{EU}$ becomes ==the Bellman optimality operator.==
:::
:::
:::

### Notation — the symbols of this lecture
{sub: and where they differ from Lecture 2}
::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $X,Y,Z$; $\perp$; $F$ | variables; independent; fault | $x_i$, $\mathrm{pa}_i$; $n$, $k$, $M$ | node, its parents; nodes, parents, values |
| $B,S,E,D,C$ | battery, panel, electrics, trajectory, link | $b^1$, $d^1$, $c^1$; $T_k$; $w$ | the value 1; a factor; a sample's weight |
| $S,R,T,J$; $B,E,A,R$ | wet grass; burglar alarm | $W,M,C,D$; $a_m,b_m,\sigma_m$; $c_0,b$ | aircraft; regression per type; logistic |
| $C$, $o_i$; $\theta$, $G$, $N_{ijk}$ | class, feature; tables, graph, counts | $S_t$, $M_{ij}$, $N_{ij}$, $p_t$ | Markov state; transition; moves $j\to i$; marginal |
| $X_t$, $Y_t$, $y_{1:t}$; $G$, $W$ | hidden state, data; heater modes | $a$, $h_t$, $L$; $a_t$; $\sigma_t^2$ | AR model; drifting weights; ARCH, GARCH |
| $A$, $C$, $Q$, $R$; $w_t$, $v_t$ | Kalman matrices; noises | $m_t$, $P_t$, $K_t$; $m_t^-$, $P_t^-$ | mean, covariance, gain; predicted |
| $U$, $\mathrm{EU}$, $\mathrm{MEU}$, $\mathrm{VOI}$; $V_t$, $r_{t+1}$ | utility, its expectations; value, reward | $O^1$, $T$, $D$, $p$; $H,V,A$ | test, treatment, disease; collision |
| $E,P,I,S$; $U_C,U_B,U_S$ | PhD example; its utilities | $D_i$, $\mathcal X_i$, $\mathcal L$, $\mathcal T$; $h_t$, $b_t$ | decisions, chance sets; history, belief |
:::

::: note
Where this lecture differs from Lecture 2: θ was one coin bias and is now the collection of local tables; Lecture 2's data weight κ returns as the Kalman gain K_t, and its x_i features become the time-series state x_t. Clashes to say aloud, because the source reuses letters example by example: S is the solar panel, the sprinkler, the Markov state S_t and the start-up; B is the battery and the burglary, and the source's B_t is the Kalman emission matrix written C here; E is the electrical state, the earthquake and education; D is the trajectory, the disease, the data in P(G | D) and the decisions D_i; C is communication, the class, the radar cross section and the emission matrix; A is a generic variable, the alarm and the Kalman transition matrix; R is rain, radio and the measurement noise covariance; T is Tracey's grass, the treatment and the factors T_k; M counts values per variable and is the aircraft type, the transition matrix and money in the lottery; P is a probability, the Kalman covariance P_t and the prize; W is wing span and the weak heater mode; G is the graph and the good mode; w is a sample weight and the Kalman process noise w_t; h_t is the AR lag vector and the history; L is the AR order; H, V, A are the collision example's closenesses and alarm. The HMM query slides write y_{1:s} and y_{1:u} for observation horizons other than t. The superscript in b¹ is a value, while O¹ is the first test. Grouped under a family in the table: x_t and y_t are the state and observation in the linear Gaussian model; F_t and A_t are the fault and alarm at time t; η_t is the coefficient noise; ω, α_i and β_j are the ARCH and GARCH coefficients; c₀ and b are the detection curve's centre and scale.
:::

### Reading guide — representation, inference, learning and decisions
{sub: one main idea, one comparison, one application}

| Role | Read or revisit | Question to answer |
|---|---|---|
| **Core** | [Koller & Friedman, *Probabilistic Graphical Models* (2009): selected sections on Bayesian networks and inference](https://mitpress.mit.edu/9780262013192/probabilistic-graphical-models/) | Which factorisation and independences does a graph encode? |
| **Compare** | Discrete HMM filtering against the linear Gaussian Kalman update | Which quantities change when a state becomes continuous? |
| **Apply** | The source's alarm, aircraft and PhD-decision examples | Which question asks for a probability, a learned model or an action? |

::: keypoint
The book serves as a reference for selected concepts.
The core exercises are a small factorisation and one filtering step.
:::

::: note
Structure search and the advanced time-series models are second-pass reading.
:::

### Conditional independence turns an unmanageable joint distribution into a graph.
{layout: standout}

Small local tables replace one exponential table.<br>Sums factor because edges are missing.<br>Decision and utility nodes add actions and values.

### Questions?
{layout: standout}

The decision network is the one-shot ancestor of the MDP and of reinforcement learning.<br>It holds belief, action and value before time enters.
