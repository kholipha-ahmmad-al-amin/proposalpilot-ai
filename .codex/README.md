# .codex folder

This folder holds project-level configuration for the Codex coding agent
(https://openai.com/codex/) when it works on ProposalPilot AI.

- `config.toml` sets the model, approval policy, sandbox mode, the standard
  install, dev, build and verify commands, and the Cloudflare deployment target.
- Project rules recorded there: never commit secrets, the demo has no login
  wall and no password, keep the F1 to F10 claims at /features true, and keep
  synthetic sample data and fictional funders labelled.

Live site: https://proposalpilot-ai-8gi.pages.dev
