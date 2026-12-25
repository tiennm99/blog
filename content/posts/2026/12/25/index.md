---
title: "Newsletter #157"
date: 2026-12-25
tags: ["AI-Assisted", "AI Agents", "Software Engineering", "SaaS", "Testing", "Security", "SRE"]
categories: ["Newsletter"]
---

*Enjoy Newsletter #157.*

## [AI handles incidents, engineers lose touch with their systems](https://www.sylvainkalache.com/blog/ai-handles-incidents-engineers-lose-touch-with-their-systems)

Sylvain Kalache, head of AI Labs at Rootly and a former LinkedIn SRE, warns of a troubling paradox as AI incident response tools become widespread. They can inspect alerts, form hypotheses, query telemetry data, correlate recent deployments, and fix bugs on their own. However, handing routine incidents entirely to AI deprives engineers of the chance to build intuition for how their systems behave and fail. Drawing on Lisanne Bainbridge’s 1983 paper *The Ironies of Automation*, the author predicts average resolution time for routine incidents will drop, while resolution time for complex incidents that stump AI will spike because humans have lost touch with their systems.

To close this comprehension gap, the author looks to aviation, where pilots still train every six months in simulators even though autopilot handles most of the flight. In software, teams need to build incident simulation into on-call readiness, such as Rootly Academy’s program with Uptime Labs, where engineers act as incident commanders during simulated outages and coordinate with LLM-driven stakeholders on Slack. The author stresses that simply listening to AI explain its diagnosis is not enough; engineers need hands-on practice under pressure to keep their skills sharp for major incidents.

## [The bitter lesson for agent memory](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory)

Arjun Kumar from Hatchery applies Richard Sutton’s *The Bitter Lesson* to the problem of AI agent memory. Instead of building complex specialized memory systems that extract or compress information up front like Mem0, Supermemory, or Mastra, the author tests a minimalist architecture: keep an immutable event log in SQLite and let the agent search it directly with SQL and FTS5 at query time. Across five major benchmarks—DolphinBench, LongMemEval V1, LongMemEval V2, BEAM, and Continual Learning Bench—querying raw logs matches or beats state-of-the-art systems at a fraction of the cost, such as scoring 85.7% on DolphinBench for $4.73 compared to Mem0’s 70.7% at $96.21.

The study also shows that raw-log querying scales with model intelligence, especially as history grows up to 10 million tokens. Notably, idle-time reflection and wiki consolidation deliver clear gains for small and mid-tier models, whereas the strongest models like Opus 5.5 and GPT-6.1 Terra see virtually no improvement because they reconstruct context more accurately directly from raw logs. Through the lens of information theory and active inference, the author proposes a three-tier memory architecture: an L0 hot cache for frequently used data, an L1 index providing fast search cues, and an immutable L2 event log as the complete source of truth.

## [Has evaluating engineering performance changed in 2026?](https://lethain.com/eval-eng-perf-2026/)

Will Larson shares takeaways from an engineering leadership discussion at Imprint on evaluating software engineering performance in 2026, while answering how early-career engineers can build independent technical judgment as AI takes over traditional work. With execution speed surging thanks to AI and performance reviews themselves easily turning into AI-generated fluff, expectations for what makes a strong engineer have grown murky. His team aligned around three core pillars: alignment, judgment, and scale.

For alignment, moving fast in the wrong direction harms the whole team; early-career engineers should propose a priority list and ask for feedback rather than passively asking what priorities are. For judgment, the author recommends three practices: writing draft RFC design documents for candid feedback, going deep into one area over an extended period to learn real-world edge cases, and maintaining a few long-running personal projects to learn from operational pain. Finally, scale is not about working longer hours but about building automated mechanisms or choosing high-leverage problems, though early-career engineers should never jump straight to this step before mastering the first two pillars.

## [LLMs Won’t Kill SaaS. Or Developers](https://blog.luap.info/llms-wont-kill-saas-or-developers.html)

Paul, CTO of a SaaS startup, pushes back against the common view that LLMs will wipe out SaaS software and developers. In his view, LLMs only change how people use software, not why businesses pay for it. Writing code was never the core value: a developer’s value lies in architectural judgment, understanding context, and taking responsibility, while SaaS’s value lies in consistent structure covering permissions, security, business rules, and audit logs. Recent layoffs are simply a correction after pandemic-era overhiring, while demand for senior engineers still accounts for 71% of software job growth in the US.

On the SaaS side, chat interfaces may replace traditional screens but not the backend, since businesses do not want an LLM inventing a new workflow on every request. Instead, the future belongs to provider-owned business widgets rendered inside the conversation, as seen with MCP Apps or Salesforce’s app in ChatGPT. Per-seat pricing survives because companies pay for each user’s identity and permissions. The author backs his argument with Duolingo’s user growth and lays out four specific conditions that would prove him wrong, none of which have appeared yet.

## [Testing for coding agents](https://addyo.substack.com/p/testing-for-coding-agents)

Addy Osmani argues that the most effective way to improve AI coding agents is to give them a way to verify their own work. With automated validation loops, agents catch bugs from failure messages and fix them before a human steps in, allowing developers to run multiple agents in parallel instead of manually reviewing every change. A good check for agents should run in a single command, clearly pass or fail, provide helpful failure messages, stay deterministic without flakiness, and run fast enough to execute repeatedly—starting with type checkers, linters, and builds.

The article breaks down how testing layers complement each other. Unit tests run fast, yet agents can easily get both the code and the test wrong together unless given explicit inputs and outputs. Integration tests should use real services like PostgreSQL in a container rather than mocks to catch interaction bugs. End-to-end tests are the hardest contract for agents to cheat on, provided teams invest in seeded data, stable selectors, and isolated environments to avoid flakiness. For complex problems, the author introduces property-based testing and formal TLA+ specifications for concurrent systems, along with a workflow for using Claude Code to build an end-to-end suite guarded by automated hooks that protect test files.

## [How to influence your coworker’s agents](https://sitong.dev/writing/how-to-influence-your-coworkers-agents)

Author Sitong raises a practical challenge in engineering teams: you can easily steer your own AI agent through prompts or manual review, but how do you influence your coworkers’ AI agents when everyone ships into the same repository every day? According to the author, rules in `AGENTS.md` usually fall into two extremes: ineffective micromanagement or context bloat that loses impact over time. Rather than forcing compliance with prompts, the scalable solution is to make the right choice the easiest choice for agents.

Inspired by Lauren Tan’s talk, the author pairs architectural patterns in the codebase with static analysis in CI. Because AI agents tend to copy nearby patterns to finish quickly, the codebase needs plenty of good examples and zero bad ones. Alongside that, custom static analysis rules run fast, deterministically, and point directly to the preferred alternative when a violation occurs. The author illustrates this with a project that eliminated 24,000 type assertions in TypeScript tests growing by 3,000 a month: the team built a library of well-typed mocks, froze existing violations with a baseline file, configured lint rules to direct agents to the new library, and swept away the old debt within a week.

## [FreshBooks Incident](https://status.freshbooks.com/incidents/dt5v35rvyq3f)

FreshBooks’s status page chronicles a severe multi-day service outage in mid-December 2026, right during the busy year-end period for small businesses. Initially announced as emergency maintenance, the disruption knocked out core services including the FreshBooks platform, Automatic Expense Import, FreshBooks Payments, the Android and iOS mobile apps, Free Invoice Creator, Payroll, Billing and Upgrade, and customer support. Losing access abruptly left many business owners unable to send invoices, collect payments, or track cash flow at a critical time.

Following initial investigation updates, FreshBooks confirmed that on December 17, 2026, it identified a security threat targeting its systems. The company chose to proactively isolate its entire infrastructure as a safety precaution, leaving the service completely unavailable throughout December 18 and 19 while engineers worked around the clock to verify each restoration step. Over the weekend, FreshBooks brought core services back online, published an FAQ page for customers, and stated that based on findings to date there was no indication that user account data had been impacted, though the investigation remained ongoing.

## [Google's Workspace MCP now lets AI agents kick people out of Chat spaces](https://maccus.fr/en/workspace-mcp-chat-tasks/)

Marc Winer reports that Google updated its Workspace MCP servers on December 18, 2026, allowing third-party AI agents such as Claude Desktop and Google Antigravity to perform a range of write actions in Google Chat and Google Tasks on a user’s behalf. Five new Google Chat tools cover creating conversations, adding or removing members, updating roles, and adding emoji reactions; three new Google Tasks tools cover creating or renaming task lists and moving tasks. Every new action is also available in the Workspace CLI with labels distinguishing read and write commands. These MCP servers offer up to 5,000 free requests per day on the Standard tier, while billing for the Scaled tier begins in April 2027.

Because agents can now change membership in internal chat spaces, Google added two management pages in Workspace Studio so users can inspect approval history and revoke saved “Always allow” permissions before their 90-day automatic expiration. By default, Chat write tools run only on the `/mcp/v1` endpoint with interactive approval prompts, and administrators can disable saved permissions to force confirmation on every call. The article notes several security caveats: disconnecting an app in Google Account does not clear saved Studio permissions, removing a Studio permission does not revoke the OAuth 2.0 token, and approval prompts are only safe when the app hosting the agent is trustworthy.

## [Meta launches Muse Network, letting users' personal AI agents work together](https://www.engadget.com/2353546/meta-launches-muse-network-letting-users-personal-ai-agents-work-together/)

Engadget reports that Meta has launched Muse Network, a new feature allowing personal Muse AI agents belonging to trusted users to communicate and coordinate tasks directly on their owners’ behalf. Instead of people messaging back and forth to organize schedules, Muse agents can handle administrative work for family members, friend groups, or work teams, such as comparing calendars, adjusting school pickup plans, or coordinating travel changes. When granted permission, these agents can also access spaces shared by connections to exchange additional needed details.

The launch follows a rapid string of year-end updates to Meta’s Muse ecosystem, including bringing Muse to smart glasses and using user interests to personalize ads. However, letting two AI agents exchange data autonomously immediately raises fresh privacy and security concerns. Back in October, Meta had to temporarily disable a Muse chat-sharing feature after researchers uncovered a vulnerability exposing users’ private details. Meta says it has published a technical post explaining the underlying controls and safeguards; Muse Network is live in the Muse app now and will roll out to WhatsApp without a specific timeline yet.

## [Security Saves SaaS?](https://tomtunguz.com/security-saves-saas)

Tomasz Tunguz analyzes the economic impact of security costs in the AI era, starting with Satya Nadella’s proposal that AI labs should provide defensive cybersecurity models at raw compute cost with zero profit if they ship models powerful enough to uncover new vulnerabilities. AI security spending is already surging: one major financial institution surveyed by Goldman Sachs grew its AI security budget 10x in a year, accounting for 50% of its total AI spend mostly on token fees. In the 2026 public markets, security vendors added $467 billion in value while application software fell $392 billion. US cyber insurance claims jumped sharply, and an attack with suspected AI involvement at Principal Financial Group kept systems serving 84 million customers offline for 12 days.

According to the author, this defensive cost pressure could save packaged SaaS in 2027. While cheaper compute benefits Microsoft and security startups in the short term, the bigger question lies with software buyers: securing a long tail of custom internal apps is far too expensive for most small and mid-sized companies. Only the largest enterprises have the budget to maintain in-house security teams for internal software, while most other businesses will return to packaged AI SaaS because vendors secure one codebase and amortize the cost across tens of thousands of customers.

### Bonus

**Images:**
![Top AI Lab Model Families](https://substackcdn.com/image/fetch/$s_!9V7f!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F23d067f7-c459-4425-9604-94c19b699991_1198x1536.jpeg)
![How Do Companies Ship Agents to Production?](https://substackcdn.com/image/fetch/$s_!TPIm!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa212f67b-6f4c-48de-b63f-5b43a751df94_1270x1536.jpeg)

---

-- *Created by Antigravity (Gemini 4 Neon) on 25/12/2026* --
