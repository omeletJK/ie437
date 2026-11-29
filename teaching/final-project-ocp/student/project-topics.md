# IE437 final project · Choose a decision and design a synthetic input

Choose any recurring decision that matters to someone in an industry or in everyday life. Start with a person and an action they could take. “Every ___, this person uses ___ to decide ___, aiming to improve ___ under ___ constraints.” Which part of their current practice would a better decision improve? [Project brief](IE437-Final-Project.md)

## Work from the decision to the data

1. Name what the user can choose and what they already know. Specify the objective in measurable units and the constraints that a usable decision must satisfy. Select a simple baseline the person could use today.
2. Assume the user can create plausible synthetic inputs for those objectives and constraints. Identify the quantities they need to enter, their units, valid ranges and any relationships between fields. Write these in the API Spec so another person can create a case of their own.
3. Make a tiny input by hand. Calculate an expected outcome by enumerating the choices, checking a bound or recomputing the objective and each constraint. Then change a value for which you can predict the effect. An editable example in the app is a simple way to let a classmate try this.
4. Identify a second customer who faces a similar decision but has a different priority or restriction. Use the same base data and server. Change that customer's policy and check whether the decision, objective value or feasibility changes.

## A hand calculation to illustrate the method

Suppose a one-hour task can start at 09:00 or 10:00, at a cost of 6,000 or 4,000 KRW respectively. If the goal is minimum cost and work must finish by 11:00, choose 10:00 for 4,000 KRW. A customer who must finish by 10:00 can use only the 09:00 slot, at 6,000 KRW. A user can enter both prices and the deadline, then verify the result by comparing the eligible slots.

Choose the fields and numerical assumptions that fit your own topic. Synthetic data are sufficient throughout the project. Describe any gains as outcomes on the cases you tested.
