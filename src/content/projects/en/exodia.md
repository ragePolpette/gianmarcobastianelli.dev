---
name: 'Exodia'
node: base
role: primary
kind: agent
tagline: 'Autonomous agent that takes a Jira ticket all the way to a pull request.'
summary: 'from Jira ticket to pull request'
problem: 'Most ticket-to-code demos collapse the job into one risky step: read a ticket, edit files, open a pull request.'
outcome: 'Tested and used in production: tickets come out as reviewable pull requests, and doubts go back to Jira as questions instead of into the code as guesses.'
stack: ['Node.js', 'MCP', 'Jira', 'Bitbucket', 'provider-agnostic LLM runtime']
status: active
repo: https://github.com/ragePolpette/Exodia
components:
  - card: 'Head'
    label: 'Exodia'
    role: 'harness core'
  - card: 'Right arm'
    label: 'Atlassian MCP'
    role: 'Jira intake'
    external: true
  - card: 'Left arm'
    label: 'Atlassian plugin'
    role: 'Bitbucket pull requests + pipelines'
    external: true
  - card: 'Right leg'
    label: 'llm_context'
    role: 'semantic retrieval'
    project: llm-context
  - card: 'Left leg'
    label: 'llm-memory'
    role: 'per-ticket memory'
    project: llm-memory
---

Exodia splits the job into stages. It reads the ticket, maps it to the right repository, loads context and memory, proposes a change and audits it before anything is written. Then it implements the change, verifies the evidence and opens the pull request only if policy allows it.

Every run starts from a clean worktree: Exodia fetches the base branch, stops if it finds uncommitted changes and creates the ticket branch from there. If the ticket is blocked or fails, that worktree is reset. The model works in a read-only sandbox in every phase except the implementation itself. Before the commit, a diff gate caps the number of changed files and lines, and only the paths allowed for that repository are staged.

When confidence is too low, Exodia leaves a question on the ticket and parks the run; a later run picks up the answer and carries on. Answers and approvals count only when they come from the configured list of authorized responders. Everyone else is ignored.

It is assembled from five parts, named after the five cards of Exodia the Forbidden One: the harness is the head, the limbs are MCP servers and external integrations. The Bitbucket arm is the Atlassian plugin today: the MCP server I had written for that stopped making sense once the plugin gained Bitbucket access, so I removed it.

Current state: I'm reworking it from a proof of concept into a presentable showcase. Benchmarks (tickets processed, reviewable pull requests, questions, failures, time and cost) come with the rework: until I've measured them, I won't claim them here.
