+++
title = "Projects, Milestones, Tasks"
author = ["Cash Prokop-Weaver"]
date = 2024-12-18T18:35:00-08:00
lastmod = 2026-12-07T15:06:00-08:00
draft = false
slug = "87c2a77c-eb10-48be-b87b-3368a10e14ba"
+++

A Composable approach to project management which I, at time of writing, adore for individual contributor work.

<div class="ox-hugo-table fullwidth">

| Type      | Description                                                                                                                                                            | Example                            |
|-----------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------|
| Project   | A collection of milestones with an overarching story                                                                                                                   | Add authentication to an app       |
| Milestone | A collection of tasks with an overarching story                                                                                                                        | Add the login page                 |
| Task      | A small, self-contained unit of work{{< sidenote >}}For example: "Add feature X", "Rollout to 10%", "Analyze metrics", or "Create v1 draft dashboard"{{< /sidenote >}} | Add error message for bad password |

</div>

-   Deadlines exist for projects and milestones. Ideally, the deadline of a task is the deadline of its associated milestone
-   The effort estimate of a milestone is **not** the sum of the effort estimates of its tasks; it's that, plus a little more. A naive sum over the tasks fails to account for the missing (despite best efforts) glue work hidden within the milestone{{< sidenote >}}Even more so when multiple people share the milestone, since coordination overhead grows non-linearly as you add people (Brooks's Law: adding manpower to a late software project makes it later).{{< /sidenote >}}.
-   Milestones are discussed and written about more often than individual tasks, so give them clear, human-understandable names{{< sidenote >}}For example: "Add the login page" vs. "Milestone 2"{{< /sidenote >}}
-   Projects face outward. Projects are what other teams, contributors, managers, leadership, etc., are aware of and track
-   Milestones are done when all of their internal tasks are done
-   Tasks are, ideally, SMART and take less than a day to complete

Related: Fixed time, variable scope


## Backlinks {#backlinks}

-   [Build software with agents]({{< relref "build_software_with_agents.md" >}})
