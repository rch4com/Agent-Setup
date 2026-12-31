# Repository-local AI agent bootstrap

**English** · [한국어](AgentSetup-README.ko.md) · [Changelog](AgentSetup-README-CHANGES.md)

A script that initializes shared instructions and shared Agent Skills
**within repository scope only**, so that Claude Code, Codex, OpenCode,
Antigravity (Google agent IDE/CLI), GitHub Copilot CLI, and VS Code Copilot can
all be used together in one repository,
plus an optional-item installer that installs plugins, MCP servers, and skills
**with each CLI's own official install commands**.

## Five-minute start

```bash
cd <a git repository>
npx @rch4com/agent-setup bootstrap --dry-run   # see what would be created
npx @rch4com/agent-setup bootstrap             # shared guide, skills, per-tool config
npx @rch4com/agent-setup                       # pick plugins, MCP servers, skills
```

On the screen, `Tab` switches tabs, `Space` picks, `Enter` submits. `[+]` means
to be installed, `[-]` to be removed, and the header's `N pending change(s)`
summarizes what Enter will do. `F1` for help, `Ctrl+Q` to quit. Everything below
is reference material for later.

## Generated structure

```text
repository/
├─ AGENTS.md
├─ README.md           # project docs — drafts to fill by interview
├─ CLAUDE.md
├─ opencode.jsonc
├─ .agents/
│  └─ skills/
│     └─ repository-check/
│        └─ SKILL.md
├─ .claude/
│  ├─ settings.json
│  └─ skills/          # link to .agents/skills, or a managed copy
├─ .codex/
│  └─ config.toml
├─ docs/
│  ├─ intent.md        # why, who for, what success means
│  ├─ product.md       # product principles: how choices are made
│  ├─ spec.md          # what it must do, with acceptance criteria
│  ├─ design.md        # design principles: how it looks and behaves
│  ├─ architecture.md  # how it is built, and the decisions
│  ├─ security.md      # security principles: what to protect, and how
│  ├─ plan.md          # milestones and tasks
│  └─ review.md        # how changes are checked
└─ .agent-kit/
   └─ README.md
```

The nine project documents (`README.md`, `docs/intent.md`, `product.md`, `spec.md`, `design.md`,
`architecture.md`, `security.md`, `plan.md`, `review.md`) are layout-only drafts written in the installer's language
(English or Korean). Each starts with `Status: draft`, `<TBD: …>` placeholders, and an
**Interview guide** at the end. `AGENTS.md` carries a "Project documents" section that
tells agents to interview you to fill a draft when the task depends on it, one question
at a time, writing only what you confirmed. The language is chosen on the first bootstrap
(the screen language) and stored as `lang` in `.agent-kit/agent-setup.json`; later runs
and teammates on other OS languages keep it, so untouched documents are never translated
by `update`. A record without `lang` (older repositories) means English.

`product.md`, `design.md`, and `security.md` keep the product, design, and security principles next
to the code, so agents follow the team's way instead of guessing. The "Product, design, and security
principles" section of `AGENTS.md` says which one to read before which kind of change.
`docs/design.md` holds principles; the files the installer's DESIGN.MD tab puts under `design-md/`
hold values such as colors and type, and neither overwrites the other. If you already have a
`SECURITY.md` at the root or in `.github/`, link to it from `docs/security.md` instead of copying it.

## How each tool is wired

- **Claude Code:** `CLAUDE.md` imports `AGENTS.md`, and `.claude/skills` is
  linked to `.agents/skills`. `.claude/settings.json` turns on Code Mode (experimental)
  by default through `env.CLAUDE_CODE_EXPERIMENTAL_CODE_MODE = "1"`. The file is committed,
  so it applies to the whole team. An existing `settings.json` keeps all its content: only
  that key is added, inside an existing `env` object if there is one, and a value you set
  yourself (including `"0"`) is never changed. A file that is not plain JSON (comments) or
  whose `env` is not an object is left untouched with a warning. To turn it off, set the
  value to `"0"`. Verified: the variable name exists in the Claude Code 2.1.325 binary;
  the behavior of Code Mode itself and whether a project-level `env` value reaches it were
  not exercised.
- **Codex:** uses the root `AGENTS.md` and `.agents/skills`.
- **OpenCode:** uses the root `AGENTS.md`, `.agents/skills`, and
  `opencode.jsonc`.
- **Antigravity (Google agent IDE/CLI):** natively recognizes the root
  `AGENTS.md` and the `.agents/` directory, so it uses `AGENTS.md` and
  `.agents/skills` as-is (no import wiring, no adapter, no new files). It has no
  project-scope MCP or plugin configuration, so the optional-item installer
  installs into it **user-globally** only, with the Antigravity CLI (`agy`)
  commands.
- **GitHub Copilot CLI:** reads the root `AGENTS.md` and `.agents/skills`
  natively, so the bootstrap creates no files for it. The optional-item
  installer uses `copilot plugin …` and `copilot mcp add/remove`, which have no
  scope flag — plugins and MCP servers go in **user-globally** only (project
  `.mcp.json`/`.github/mcp.json` are read-only to Copilot).
- **VS Code Copilot:** reads `AGENTS.md` and `.agents/skills` natively too (the
  `chat.useAgentsMdFile` setting defaults to on in the VS Code 1.145 measured
  here, so the bootstrap writes nothing). VS Code has no install command for
  plugins or MCP (`code --add-mcp` has no remove or list command, and its JSON
  argument cannot be quoted on Windows), so the installer edits files, keeping
  your comments: repo scope writes `servers` in `.vscode/mcp.json`; global scope
  writes `mcpServers` in `~/.copilot/mcp-config.json`, the file VS Code's
  *Global > Copilot* destination and `copilot mcp add` share. Plugins are not
  wired. Requires `code` on PATH.

### Tools not covered

Support for Gemini CLI, Kilo Code, Kiro, Kimi Code, and Grok Build ended in
2.0.0. The installer does not delete the files 1.x created for those tools
(`GEMINI.md`, `.gemini/`, `kilo.jsonc`, `.kiro/`, `.kimi-code/`, `.grok/`) —
remove them by hand if you no longer use them. GitHub Copilot CLI and VS Code
Copilot support returned in 2.1.0, with a different wiring from 1.x: see above.
The `.github/mcp.json` and `.github/copilot/` files 1.x wrote are no longer
managed, and `chat.useAgentsMdFile` in `.vscode/settings.json` is no longer
ensured.

Cursor, Windsurf, Cline/Roo Code, Amp, Factory Droid, and Qwen Code are not on
the list either. This repository wires only what has been measured with the real
CLI — what each tool reads and which commands install into it. Structurally,
adding one is a single entry in each of `agent-installer/lib/clis.mjs` (CLI name
and executable), `agent-installer/lib/probe.mjs` (the list commands that read
install state), and `agent-installer/lib/bootstrap/manifest.mjs` (generated
files); the per-item check that demands a reason for every unwired CLI catches
anything missed.

## Running the bootstrap

The shortest path is npx. You do not need to copy any file from this repository.

```bash
npx @rch4com/agent-setup bootstrap
npx @rch4com/agent-setup bootstrap --dry-run
npx @rch4com/agent-setup bootstrap --help
```

The package name is the scoped `@rch4com/agent-setup` only. The unscoped
`agent-setup` runs into npm's similar-name restriction — normalized, it collides
with the existing package `agentsetup`, and publishing is rejected with a 403.
The `bin` name is `agent-setup`, so the typing only gets longer when invoking it
directly through npx.

Keeping the launchers (`./setup-agents.sh`, `pwsh -File ./setup-agents.ps1`) in
the repository still works too — use that in offline environments, or when your
team prefers a committed entry point. Both launchers are thin runners with no
logic of their own; all bootstrap logic lives in
`agent-installer/lib/bootstrap/`. To add a new tool, add an entry to
`agent-installer/lib/bootstrap/manifest.mjs`, and if it needs a tool-specific
config file, add a template to `agent-installer/lib/bootstrap/templates.mjs`.

The interactive screen is enabled with `--tui` (Linux) / `-Tui` (Windows), and
**only then** does `npm install --prefix agent-installer` run first internally
(it passes through immediately if dependencies are already installed). `--menu` /
`-Menu` are the old names and still work. Every other invocation (the default
bootstrap, `-DryRun`, `-Help`, and so on) runs on the Node.js standard library
alone and needs no `npm install`.

`--skill-mode` / `-SkillMode` is also passed through to the interactive screen,
so the `Run bootstrap` action inside the screen uses the same linking mode.

The bootstrap does synchronous file work, so instead of a progress bar each log
line is prefixed with a step number like `[3/39]` — the screen cannot be
redrawn while the work blocks the event loop.

`--lang` / `-Lang` is passed through the same way and decides the display
language for this run (`en`|`ko`). If unspecified it follows the OS language, and
falls back to English for unsupported ones. You can also change it on the first
row (Language) of the interactive screen with `Enter`; the chosen language is
saved to `.agent-kit/agent-setup.json` and carries over to the next run. The
`AGENT_SETUP_LANG` environment variable works at the same precedence.

You can also call it directly, without going through the installer.

```bash
node agent-installer/install.mjs bootstrap --dry-run
node agent-installer/install.mjs bootstrap --help
```

## Keeping up to date

```bash
npx @rch4com/agent-setup@latest update             # managed files to the newest templates
npx @rch4com/agent-setup@latest update --dry-run   # just show what would change
npx @rch4com/agent-setup@latest status             # intent / reality / version
```

`update` changes **only files that are still exactly as this tool wrote them**.
The decision is based on the per-file hashes stored in the install record.

| Situation | What happens |
|---|---|
| Matches the recorded hash | Replaced with the new template |
| Hash differs | You edited it → **left alone**, reported as drift |
| File missing | Created (this is how support for new tools arrives) |
| No hash in the record | Origin unknown → left alone |

The managed block in `CLAUDE.md` is replaced only between the markers
(`<!-- agent-kit:begin -->`), so anything you wrote around it survives.

Use `update --force` to take in drifted files too. Since git is the only way to
undo it, it works **only when the working tree is clean** (untracked files
do not count — nothing of theirs is overwritten).

Hashes are computed over content normalized to LF line endings — a CRLF checkout
on Windows is not misjudged as drift.

`status` also flags items whose unwired reasons were verified (`verified`) more
than 90 days ago as `stale check` — a reason is a fact from the day upstream was
measured, and a stale one lingers on screen otherwise.

`status` also reports how many of the nine project documents are still drafts (missing, or
carrying `Status: draft` or `<TBD: …>`) and which. It only reports; it touches neither CI
nor any other file.

### Adopting a repository that already uses this

Repositories that vendored the installer have no record.

```bash
npx @rch4com/agent-setup bootstrap --adopt
```

This creates no files, only the record. It adopts **only files identical to this
version's template** — stamping a hash onto a file you had already customized
would let the next `update` erase your changes. Unadopted files show up in
`status` and can be pulled in later with `update --force`.

## Safety principles

The rules below are what the **bootstrap** (`setup-agents.sh` / `.ps1`) upholds.
The extent to which the optional-item installer uses the network and external
commands is described separately in
[What the installer runs](#what-the-installer-runs).

- Runs only inside a Git repository.
- Finds the repository root with `git rev-parse --show-toplevel`.
- Refuses to write to any path outside the repository root.
- Never reads or modifies global configuration in your home directory.
- Never overwrites existing configuration files.
- Adds the managed block to `CLAUDE.md` only when it is absent.
- Preserves an existing `.claude/skills` when it is a user-managed path.
- Adds `.claude/skills` to `.gitignore` so the adapter (link/copy) is not
  committed.
- Adds the negation entry `!.vscode/settings.json` so that the file is committed
  even in a `.gitignore` that ignores `.vscode/*` — the commit template item
  (`config.gitmessage.*`) wires VS Code settings into this file.
- Safe to run repeatedly.

## What the installer runs

Unlike the bootstrap, the optional-item installer uses the network and runs
external commands. From 2.0.0 it no longer edits each CLI's config files
directly; it calls **that CLI's official install commands**. You can see exactly
what will run for what you pick before anything runs, with `--print` (`p` on the
review screen in the interactive UI).

| Item | What runs |
|---|---|
| `plugin.*` | Claude Code: `claude plugin marketplace add <repo> --scope <scope>` + `claude plugin install <id> --scope <scope>`. Codex (global): `codex plugin marketplace add <repo>` + `codex plugin add <id>`. OpenCode: adds the module to the `plugin` array in `./opencode.jsonc` (global: `~/.config/opencode/opencode.json`) directly, preserving comments. Antigravity (global): `agy plugin install <git URL>`. Copilot CLI (global): `copilot plugin marketplace add <repo>` + `copilot plugin install <id>`. Each item wires only the CLIs its upstream documents. A marketplace registration failing with "already exists" is ignored |
| `mcp.*` | Claude Code: `claude mcp add -s <scope> <name> …`. Codex (global): `codex mcp add <name> …`. Antigravity (global): `agy mcp add <name> …`. Copilot CLI (global): `copilot mcp add [--transport http] <name> …`. VS Code Copilot: no command — edits `.vscode/mcp.json` (repo) or `~/.copilot/mcp-config.json` (global) directly. OpenCode: sets `mcp.<name>` in the same config file directly, preserving comments (OpenCode CLI syntax changed in 2.x, and the old `opencode run` path needed LLM credits) |
| `skill.*` (registry skills: agent-browser, agent-desktop, agent-handoff-manager, archify, caveman, diagram-design, ego-lite, eli5, find-skills, hallmark, html-plan, i-have-adhd, im-not-ai, impeccable, karpathy, mattpocock-skills, mcp-builder, officecli, prompt-master, remotion, strix, superpowers, taste, unslop) | Repo scope: `npx -y skills@latest add <github repo> --skill <name> --agent universal --yes --copy` — copies into the shared `.agents/skills`. Global: `… -g -a claude-code codex antigravity-cli --yes --copy` (`~/.claude/skills`, `~/.agents/skills`, `~/.gemini/antigravity-cli/skills` — OpenCode reads the first two, and Copilot CLI and VS Code Copilot read `~/.agents/skills`). Removal runs `npx -y skills@latest remove` and then deletes any leftover directory and the `skills-lock.json` entry |
| `skill.opengsd-gsd` | `npx -y @opengsd/gsd-core@latest --<runtime> --local` — once per runtime (claude, codex, opencode, copilot), downloading and running the latest version with no confirmation prompt (`-y`) |
| `skill.garrytan-gstack` | Shallow-clones the default branch of `github.com/garrytan/gstack` and then runs `bash ./setup` inside the repository. It does not pin a commit or verify integrity |
| `config.gitmessage.*` | `git config --local commit.template .gitmessage.txt` — also adds `git.useEditorAsCommitInput` and `github.copilot.chat.commitMessageGeneration.instructions` to `.vscode/settings.json` when absent (existing keys are never overwritten; removal deletes only a key whose value is exactly the one written). Also adds a marked commit-message rule block to `AGENTS.md`, and to `CLAUDE.md` when it does not import `@AGENTS.md`, so every agent CLI follows the template (agents pass messages with `git commit -m` and never see `commit.template`); removal strips only that block. Touches only the repository (no network). Global and system settings are neither read nor written |
| design.md | Downloads `DESIGN.md` from `raw.githubusercontent.com` (a document file; it is not executed). If it exists in the bundled cache, no network is used |

- Make sure you trust the target repository/package before picking an item.
  Every plugin and skill item runs third-party code — repo-scope items install
  into this repository, and global-scope (`--global`) items into this whole
  machine.
- Network calls have a 20-second time limit and an 8 MiB response body cap (a
  response that keeps streaming would never hit a time limit, so size is capped
  too).
- Adding `--print` (old name `--dry-run`) prints only the commands that would
  run and changes nothing.
- `--update` brings the installed items up to the latest version and exits
  (`--global` for the global scope; `--print` shows the commands). The `Update
  installed items` row on the Actions tab of the interactive screen does the same
  after a review screen. Only items with an update path are touched: skills re-run
  `skills add` (it rewrites the copy and the lock hash), Claude Code plugins run
  `marketplace update` + `plugin update`, Copilot CLI plugins run
  `marketplace update` + `plugin update`, Codex plugins run `marketplace upgrade`
  + `plugin add` (Codex has no `plugin update`), and helper apps run
  `npm install -g <pkg>@latest` / `uv tool upgrade` when already on PATH. Remote
  MCP servers and the `npx -y <pkg>@latest` MCP entries are always current, so they
  are skipped; Antigravity and OpenCode plugins and the items that install through
  their own upstream installer (gstack, gsd, claude-mem, ego-lite, config files)
  have no update path here and are skipped.
- MCP items register only URLs and commands in each CLI's config.
  Authentication (OAuth) happens the first time you use each CLI, and tokens are
  not stored in this repository.
- OpenCode items edit the config file directly instead of calling the OpenCode
  CLI, so they work without LLM credits and across CLI syntax changes. Verified
  with OpenCode 2.2.5 (`opencode mcp list` shows the server connected).

## Windows

Place these files anywhere in the repository and run them from PowerShell.

```powershell
powershell -ExecutionPolicy Bypass -File .\setup-agents.ps1
```

PowerShell 7:

```powershell
pwsh -File .\setup-agents.ps1
```

Claude Code's skill adapter mode:

```powershell
# Junction first, fall back to copying
pwsh -File .\setup-agents.ps1 -SkillMode Auto

# Junction only
pwsh -File .\setup-agents.ps1 -SkillMode Link

# Copy only
pwsh -File .\setup-agents.ps1 -SkillMode Copy
```

Choosing the display language (defaults to the OS language, English if
unsupported):

```powershell
pwsh -File .\setup-agents.ps1 -Lang en
pwsh -File .\setup-agents.ps1 -Lang ko
```

Check without making actual changes:

```powershell
pwsh -File .\setup-agents.ps1 -DryRun
```

Check usage (creates no files):

```powershell
pwsh -File .\setup-agents.ps1 -Help   # -h works as a short form
```

## Linux

```bash
chmod +x ./setup-agents.sh
./setup-agents.sh
```

Claude Code's skill adapter mode:

```bash
# Symlink first, fall back to copying
./setup-agents.sh --skill-mode auto

# Symlink only
./setup-agents.sh --skill-mode link

# Copy only
./setup-agents.sh --skill-mode copy
```

Choosing the display language (defaults to the OS language, English if
unsupported):

```bash
./setup-agents.sh --lang en
./setup-agents.sh --lang ko
```

Check without making actual changes:

```bash
./setup-agents.sh --dry-run
```

Check usage (creates no files):

```bash
./setup-agents.sh --help   # -h works too
```

## Handling of existing files

The following files are kept if they already exist.

```text
AGENTS.md
CLAUDE.md
.claude/settings.json
.codex/config.toml
opencode.jsonc
```

The nine project documents are kept too — never overwritten — but they get the content check
below instead of being skipped whole.

```text
README.md
docs/intent.md
docs/product.md
docs/spec.md
docs/design.md
docs/architecture.md
docs/security.md
docs/plan.md
docs/review.md
```

Existing files are never overwritten, but the bootstrap checks their **content**
and appends only what is missing (each check is by content, so a rerun changes
nothing and anything you wrote yourself counts):

- `AGENTS.md` — each `## ` section of the template (matched by heading in either
  language, so an English file is not given the same section again in Korean); and,
  when `.gitmessage.txt` exists, a rule telling agents to follow it (skipped if
  the file already mentions `.gitmessage.txt`).
- The nine project documents (`README.md`, `docs/*.md`) — each `##` section of the template
  that the file lacks, appended at the end in the installer's language. A section counts as
  present when a heading of the same name exists in either language, at any heading level
  (`#`–`######`), or under a common synonym (for `README.md`: Installation, Getting started,
  Examples, Structure, Docs, Contribute, Licence …), so a hand-written README is not given
  the same content twice. The Interview guide is appended only when the file has a
  `<TBD: …>` placeholder to fill. A document that carries the installer's own `Status: draft`
  or `Status: ready` line is left alone entirely, so deleted sections are not brought back —
  add `> Status: ready` under the title of a hand-written document once it is complete, and
  the bootstrap stops appending to it. A line such as `Status: stable` does not count.
- The "Document interview" section of `AGENTS.md` — interview rules are needed only while a
  document is a draft. When no draft is left the agent deletes the section (the section says
  so), and in a repository where all nine documents exist and none is a draft, the bootstrap
  and `update` do not put the deleted section back. No separate skill is created.
- `docs/plan.md` asks about an issue tracker. With a tracker, the tracker is the source of
  truth for tasks and the plan keeps only the goal, milestones (issue links), and risks.
- `CLAUDE.md` — the shared-instruction import block, unless the file already has
  the agent-kit block or an `@AGENTS.md` line.
- `.codex/config.toml` — `project_doc_max_bytes`, inserted before the first table.
- `opencode.jsonc` — the `$schema` key.

## Optional-item installer (agent-installer)

A console tool for picking plugins, MCP servers, skills, repository settings, and
design.md documents with checkboxes to install/remove. Check and submit to
install; run it again and it scans the actual environment so installed items come
up pre-checked, and unchecking removes them.

The interactive screen is a single list of **a search box + tabbed list**. You
move between the Actions, PLUGIN, MCP, SKILL, CONFIG, and DESIGN.MD tabs to make
your picks, then submit once at the end to **apply them all at once**.

Focus moves between two places, the **search box** and the **list** — typing
naturally moves you up to the search box (shown with the input cursor `▌`), and
pressing `↓` takes you down to the list. Pressing `↑` at the top of the list
returns to the search box. **The meaning of `Space` depends on focus.**

| Key | What it does |
|---|---|
| Any character · `/` | Move up to the search box and start searching (in the search box `Space` is part of the query → **multi-word search**) |
| `↓` / `Enter` (search box) | Go down to the list (cursor on the first result) |
| `↑` / `↓` / `PgUp` `PgDn` (list) | Move the cursor. `↑` at the top returns to the search box |
| `Space` (list) | Select/deselect the item under the cursor |
| `Tab` / `Shift+Tab` / `←` `→` | Move between tabs (selections accumulate across tabs) |
| `Enter` (list) | On a `[▶]` action row (Language, Install scope, Update installed items, and Run bootstrap on the Actions tab, the three sync actions at the top of the DESIGN.MD tab), run that action; otherwise **submit** (review screen → apply all) |
| `Ctrl+A` | Select/deselect all visible items in the current tab |
| `Ctrl+O` | Preview the item under the cursor (design.md opens in a browser) |
| `Ctrl+F` / `Ctrl+B` | Cycle the CLI filter forward / backward (All → one CLI at a time; the position shows at the right of the search line, as in `CLI › codex (2/4)`) |
| `Ctrl+D` | Expand/collapse the detail panel to full screen |
| `Home` / `End` | Jump to the first / last row |
| `F1` | Key guide (any key closes it) |
| `Ctrl+Q` | **Quit** — from any focus, and from the review screen, in one press |
| `Esc` | Clear the query → go to the list → press again to quit |
| `p` (review screen) | Without applying, lay out the CLI commands to run and the after-install steps outside the screen |

**The key to leave is `Ctrl+Q`.** `Ctrl+C` means "abort", and `Esc` first undoes
the query and focus, so it takes up to three presses to get out — neither was
easy to learn as "the key to leave". `Ctrl+Q` works in one press regardless of
state, and it is **always shown** at the far bottom-right of the screen. Other
hints fold onto two lines when the terminal is narrow (an 80-column Korean
screen does that) and get truncated from the tail if that is still not enough,
but this spot survives — precisely because it is the guidance you need most at
that moment.
The letter `q` was avoided for the same reason as `c` and `d` (pressing any
character in the list moves you up to the search box). Raw mode turns off the
terminal's flow control (`Ctrl+S`/`Ctrl+Q`), so it is not intercepted.

`Ctrl+F`, `Ctrl+B`, `Ctrl+D`, and `Ctrl+Q` work from either focus, the search box
or the list — right after narrowing by search is exactly when you want to layer
on a CLI filter. Not using letter keys like `c`/`d` is deliberate: pressing any
character in the list focus moves you up to the search box, so assigning `c` to
the filter would make it impossible to type `codex` as a query.

- **The check mark says what Enter will do, not whether the row is ticked** —
  `[×]` installed and left alone, `[+]` to be installed (or completed) this time,
  `[-]` installed but unticked, so to be removed, `[ ]` absent and not chosen.
  The header always carries the count and breakdown, as in `3 pending change(s)
  (+2 -1)` — `selected 3 / 106` is a sum of install state and says nothing about
  what Enter will do.
- **Every item shows its CLI coverage right after its status** — the supported
  CLI names, as in `claude·opencode`. Which CLIs are supported depends on the
  **chosen install scope**: Codex and Antigravity install plugins and MCP
  servers only user-globally (Copilot CLI too), so in repo scope they drop out with "switch the
  scope to Global" as the reason. CLIs not on this machine's PATH are dropped
  from the list and noted separately, as in `codex missing`. Items on the CONFIG
  tab are repository conventions rather than CLI wiring, so they carry no such
  indicator and are not filtered by the CLI filter.
- **`--list` carries the same information** — coverage, target file, and
  install location follow the status, id, and name. CI reads this path, so it
  must not disagree with the screen.
- **`F1` opens the key guide** — every key with its meaning on one screen, which
  the two-line footer cannot hold. `Home`/`End` jump to the first/last row.
  Resizing the terminal redraws at the new size without a keypress.
- **Items that contend over one file are drawn as radios and only one can be
  on** — the English and Korean commit templates are such a pair. They are drawn
  as radios `( )` instead of checkboxes `[ ]` to head off the "you can pick
  several" misreading, and the group header states both the target file and the
  rule (`Commit message template · .gitmessage.txt · pick one`). Turning one on
  turns the sibling off (even when the sibling is hidden by the search), and the
  status line tells you what was deselected. `Ctrl+A` also turns on only one from
  the group, and an already-chosen variant wins.
- **The detail panel shows the target file first** — for items with a single
  fixed target (the commit template), `Target file  .gitmessage.txt` comes before
  the description. The flat list you get when running with no arguments where a
  screen cannot be opened (pipes, CI) carries the same information — there are no
  group headers there, so there would be no other way to know (`--list` carries
  coverage, target file, and install location too).
- **The detail panel below the list unfolds the full text of the item under the
  cursor** — which CLIs it is wired into, which ones are not and why (grouped by
  identical reason, as in `not wired for 2: codex·antigravity — reason`), plus
  the item's note and description across multiple lines. Skill and plugin items
  end with a one-line intro and three first-use prompts. The hint keeps only
  status and coverage. The panel height is determined **by terminal size only**,
  independent of cursor position — a height that changed as you moved the cursor
  would make the list bounce. If the terminal is short, the panel disappears
  entirely. Use `Ctrl+D` to expand the panel to full screen.
- **Applying a CLI filter with `Ctrl+F`/`Ctrl+B`** drops items not wired into
  that CLI out of the list entirely. Where the detail panel's wiring table shows
  one item in depth, this filter answers the same question from the other
  direction ("what works in this CLI").
- **Within a tab, items are grouped by character** — subgroup headers appear in
  the order Token savings · Code understanding · Memory & handoff · Design taste ·
  Writing & explanation · Way of working · Motion graphics · Video editing · Social
  media · App & browser control · External services & tools, with counts alongside.
  Items made for Claude Code alone carry a `Claude only` mark in place of `CLI n/N` —
  a shared skill with that mark still lands in `.agents/skills`, but only Claude Code has a use for it. Tabs (PLUGIN·MCP·SKILL) are about
  "what installs it", which makes comparison hard when picking — the same tab
  mixes something that saves tokens with something that reviews your design.
  **The install scope is chosen on the `Install scope` row of the Actions tab**
  — `Enter` switches between repo and user-global; switching rescans the items
  for that scope and resets the picks to the actual install state. Turning an
  item on in global scope announces in the status line that it applies to this
  whole computer.
- Search and the CLI filter both apply within the active tab, but the **per-tab
  hit counts on the tab row** keep you from missing results in another tab
  (`DESIGN.MD 19/76`). Multiple words narrow with AND.
- On submit, a **review screen shows what will be installed/completed/removed**
  just before applying, and `Enter` applies them all. Partially covered items
  show their coverage once more on this screen, and in global scope a warning
  says that settings outside this repo (`~/.codex` etc.) will change. Pressing
  `p` lays out the same commands outside the screen without applying — you can
  copy them and run them yourself (on a screen opened with `--print`, `Enter`
  does this too). You can go back with `Esc`.
- **A progress bar runs in real time while applying** — the item and command
  currently running, elapsed time, and a `done/total` count, refreshed every
  100 ms. External command execution is asynchronous so the event loop is not
  blocked, which is why elapsed time actually advances. `Ctrl+C` only
  **requests** a stop — the item currently running finishes first. Killing a
  package install mid-command would leave a half-installed state. Items not yet
  started are marked "skipped". Skipped does not count as failure — it is
  excluded from both the failure tally and the exit code. Stopping on purpose is
  different from something going wrong.
- **When applying finishes, the after-install steps are announced once per
  CLI** — start a new session, restart OpenCode or Antigravity, start Copilot CLI fresh, reload the VS Code window, and, if an item
  with hooks (Ponytail, ECC, ai-memory) went into Codex, the step of opening
  `/hooks` in `codex` to trust the new lifecycle hooks. Item-specific
  prerequisites (for example the ai-memory binary and `ai-memory setup`) are
  listed separately below. If one CLI's command fails, only that CLI's remaining
  steps are skipped and the other CLIs carry on — the failed command and the
  last few lines of its output stay in the result.
- **In non-interactive (`--set`) and CI (non-TTY) runs, plain progress lines**
  appear one per item instead of a bar — so as not to pollute logs with ANSI
  control characters.
- `Ctrl+A` touches **only visible items** — installations off screen are not
  swept up.

```bash
cd agent-installer && npm install && cd ..    # once (install dependencies)

node agent-installer/install.mjs              # interactive: check = install, uncheck = remove
node agent-installer/install.mjs --help       # usage (design and bootstrap support --help too)
node agent-installer/install.mjs --list       # print current state only (repo scope)
node agent-installer/install.mjs --global --list
                                              # state in user-global scope
node agent-installer/install.mjs --set mcp.notion,plugin.obra-superpowers
                                              # non-interactive: the given set becomes the target state
node agent-installer/install.mjs --global --set plugin.dietrichgebert-ponytail,plugin.akitaonrails-ai-memory
                                              # install user-globally (global items not
                                              #  in the list are not removed)
node agent-installer/install.mjs --print --set plugin.dietrichgebert-ponytail
                                              # print the CLI commands only (same as --dry-run)
node agent-installer/install.mjs --set ""     # remove everything in repo scope (the empty value
                                              #  must be explicit; omitting it exits with an error)
node agent-installer/install.mjs --design-dir internal=//nas/design --list
                                              # add a design.md source (repeatable)
node agent-installer/install.mjs --lang en    # display language for this run only
                                              #  (en|ko, defaults to OS language → English)
```

Example `--print` output (`--global --print --set plugin.dietrichgebert-ponytail`, on a machine
with Claude Code and Codex on PATH):

```text
# Claude Code — user-global
claude plugin marketplace add DietrichGebert/ponytail --scope user
claude plugin install ponytail@ponytail --scope user

# Codex — user-global
codex plugin marketplace add DietrichGebert/ponytail
codex plugin add ponytail@ponytail

After installing:
  Claude Code: start a new session (check /plugin if something looks inactive)
  Codex: run codex and start a new session
    hooks (Ponytail): in codex type /hooks, trust the new lifecycle hooks, then start a new session
  · Ponytail: Node.js must be on PATH for the always-on hook to run
```

Flags that take a value accept both `--set a,b` and `--set=a,b`. Unknown
arguments and typos (`--dryrun`) are not silently ignored — they exit with an
error and the usage text. For the same reason, stacking flags that choose the
action is rejected too: specify only one of `--list`/`--set` at the root, and one
of `--list`/`--set`/`--preview`/`--sync` for `design` (flags that modify
behavior, like `--global`, `--print`, and `--design-dir`, can be combined).

### Installable items

Item ids (= file names under `lib/items/`) follow `<category>.<owner>-<name>`. The owner is the upstream GitHub
owner in lowercase (for example `alibaba/open-code-review` → `skill.alibaba-open-code-review`), and it is not
repeated when the name already starts with it (`mcp.notion`, `skill.mattpocock-skills`). Items this repository
owns (`config.*`) are exempt.

| Kind | Item | Notes |
|---|---|---|
| Plugin | `plugin.dietrichgebert-ponytail` | Lean-code ruleset (`DietrichGebert/ponytail`). Installed with upstream's official commands — Claude Code (repo and global), Codex (global), OpenCode (`@dietrichgebert/ponytail`, repo and global), Antigravity (global), and Copilot CLI (global). On Codex it turns on only after you trust its two hooks in `/hooks`, and the always-on hook needs Node.js on PATH. Upstream recommends `scripts/uninstall.js` to clean `~/.config/ponytail` before removal (this item removes the plugin only) |
| Plugin | `plugin.msitarzewski-agency-agents` | The Agency (`msitarzewski/agency-agents`, MIT): 283 Claude Code subagent `.md` files in 18 divisions. They have no `SKILL.md` or plugin manifest, so upstream is cloned to `.agents/agency-agents` and each division in `divisions.json` is linked into `.claude/agents/agency-agents/<division>` (Junction on Windows); both paths go into `.gitignore`. Claude Code reads subfolders of `.claude/agents`. `integrations/` is not linked, since it would register Backend Architect twice. All 283 descriptions sit in Claude's agent list and use context. Repository scope only; Claude Code only (`Claude only` mark) — other tools need upstream's bash `scripts/convert.sh`/`install.sh --tool`. Upstream scripts and the desktop app are not installed; no hooks, API keys or network calls |
| Plugin | `plugin.anthropics-claude-code-setup` | `claude-code-setup@claude-plugins-official` (Anthropic): the `claude-automation-recommender` skill reads the codebase and recommends Claude Code hooks, subagents, skills, MCP servers and slash commands; read-only. Claude Code only (`Claude only` mark). The official marketplace is added first (an existing one is tolerated) |
| Plugin | `plugin.thedotmack-claude-mem` | Long-term memory (`thedotmack/claude-mem`, Apache-2.0): records session activity, compresses it, and injects it into later sessions. **Global scope only**, and effectively one install for every CLI — whichever CLI you pick, the Claude Code plugin is registered too. Runs upstream's installer `npx claude-mem install --ide <claude-code|codex-cli|opencode|copilot-cli> --provider claude --no-auto-start` (your own Anthropic plan, no account; also installs Bun, uv and a `claude-mem` launcher on PATH, and on Windows edits your user Path). Detected by the `claude-mem` plugin (Claude Code, Codex) or MCP entry (OpenCode, Copilot CLI). Removal is `npx claude-mem uninstall`, which removes **all** CLIs at once and keeps `~/.claude-mem`. Anonymous telemetry is on by default (`npx claude-mem telemetry disable` or `DO_NOT_TRACK=1`). Copilot CLI only searches memory. Measured in Docker on Linux; the Windows installer was not run. Antigravity is not wired (its detect/remove path was not verified) |
| Plugin | `plugin.ranxianglei-billion-context` | Context compression through a local proxy (`ranxianglei/billion-context`, MIT). **Global scope only**: installs the `bili` app when missing (`npm i -g billion-context`), then `bili plugin install claude|codex|opencode`, which edits each CLI's global config (Claude Code: user MCP `bili` + a managed settings block; Codex: `[mcp_servers.bili]`; OpenCode: `mcp.bili` + plugin entry). Detected by the MCP name `bili`; removal runs `bili plugin remove <client>`. It sets a custom `ANTHROPIC_BASE_URL` and disables native auto-compaction, so Claude Code loses account-bound features such as Remote Control while it is active. Antigravity and Copilot have only upstream's launcher (`bili antigravity`, `bili copilot`) |
| Plugin | `plugin.akitaonrails-ai-memory` | `akitaonrails/ai-memory` (MIT), which lets several agents share long-term memory and working context. Claude Code (repo and global) and Codex (global) get the upstream marketplace plugin (hooks and skills); OpenCode, Antigravity, Copilot CLI (global) and VS Code Copilot get the stdio bridge `ai-memory mcp-bridge --no-session-id` as an MCP server (no hooks) — the bridge reads its token from the data directory, so it never lands in a config file. The server that stores the memory must be running too: install the binary first with upstream `install.sh`/`install.ps1` and run `ai-memory setup` once. To pick a session back up, launch through it, as in `ai-memory run codex` |
| Plugin | `plugin.obra-superpowers` | Claude Code uses the official marketplace (`superpowers@claude-plugins-official`), Codex (global) `obra/superpowers-marketplace`, OpenCode a git module, Antigravity (global) `agy plugin install https://github.com/obra/superpowers`, and Copilot CLI (global) `obra/superpowers-marketplace`. **Only one** of this and `skill.obra-superpowers` can be chosen |
| Plugin | `plugin.affaan-m-ecc`, `plugin.mattpocock-skills` | Marketplace plugins for Claude Code (repo and global) and Codex (global); Matt Pocock also installs into Copilot CLI (global). ECC supports OpenCode, Antigravity and Copilot CLI only through `install.sh --target`, and its 284 skills would swamp the shared directory, so those are not wired (Codex native hooks need to be trusted). Matt Pocock's remaining CLIs are covered by the shared-skill edition (`skill.mattpocock-skills`), and **only one** of the two can be chosen |
| Plugin | `plugin.phuryn-pm-skills` | `phuryn/pm-skills` (MIT): 69 product-management skills and 37 workflow commands in 8 marketplace plugins, all installed for Claude Code (repo and global) and Codex (global). Codex plugins expose no commands, so Codex gets the skills only. The ninth plugin, `pm-ai-shipping`, moved to `phuryn/product-engineering` and is left out. No scripts, hooks or API keys. OpenCode, Antigravity and Copilot get only a manual copy of the skill folders upstream, and spreading them into the shared directory would clash over names such as `code-review`, so those are not wired |
| Plugin | `plugin.coreyhaines31-marketingskills` | `coreyhaines31/marketingskills` (MIT): 53 marketing skills for copywriting, CRO, SEO, ads, pricing, email, launches and sales. Installed with the upstream marketplace commands for Claude Code (repo and global) and Codex (global, `marketing-skills@marketingskills`). Run `product-marketing` first: it writes the product description (`.agents/product-marketing.md`) that the other skills read. No hooks or MCP servers. The 53 descriptions cost about 5,100 tokens in every session. Scripts in `ai-seo`, `cro` and `reverse-engineer-marketing` need Node 18+ and those in `conversion-tracking` need Python 3 (not installed); `ai-seo` and `reverse-engineer-marketing` contact the target site and public records (Wayback, crt.sh, SEC and others). `SCRAPECREATORS_API_KEY` is optional and only for ad collection; the bundled `tools/clis` use each service's own key. Sponsor tools are marked with ◆. Upstream points OpenCode, Antigravity and Copilot to `npx skills add`, but common names such as `image`, `video` and `ads` would easily clash in the shared directory, so those are not wired |
| Plugin | `plugin.alexgreensh-anidoodle` | `alexgreensh/anidoodle` (Apache-2.0): one skill that draws stills, drawing timelapses, films, explainers and interactive web animations in code (32 styles or 3D, scores composed in code), installed as a marketplace plugin for Claude Code (repo and global) and Codex (global). No hooks or MCP; the Claude marketplace fetches the whole repository (about 71MB). Not installed: Node 20+, the engine's npm install and Chromium download, ffmpeg (for anything that moves), the optional instrument sound pack, narration (local kokoro-tts, or `OPENAI_API_KEY`/`ELEVENLABS_API_KEY`, which send the text out) and whisper.cpp subtitles. OpenCode, Antigravity and Copilot get only a manual copy of the skill folder upstream, so they are not wired |
| Plugin | `plugin.earthtojake-text-to-cad` | `earthtojake/text-to-cad` (MIT): 9 skills (no hooks) that design 3D parts and assemblies from a sentence as build123d Python and export STEP, STL, 3MF, GLB or DXF, with manufacturability checks, stress checks (CalculiX), drawings, Blender renders, KiCad boards, OrcaSlicer slicing, SendCutSend checks and URDF/MJCF, installed as a marketplace plugin from the upstream `latest` branch for Claude Code (repo and global), Codex (global, with the `cad` MCP run through uvx), Copilot CLI (global) and Antigravity (global, from `main`). The skills call `cad`, so when it is not on PATH `uv tool install cad` runs too (removing deletes only the plugin; remove the CLI with `uv tool uninstall cad`). The upstream one-line installer, which edits PATH, installs into every agent app and turns on auto-updates, is not used. `cad` downloads the CAD kernel (about 620MB) on the first build, sends usage stats and crash reports by default (`DO_NOT_TRACK=1` or `cad telemetry off`) and updates itself when its server starts. Windows 11 needs Smart App Control turned off, or WSL. Blender (bpy) for renders, KiCad (kicode) for boards and the FEA solver are fetched by `cad` on first use. Not installed: OrcaSlicer for slicing, and `libGL.so.1` on Linux. OpenCode gets only a manual copy of the skill folders upstream, and upstream does not support VS Code Copilot |
| Plugin | `plugin.google-gemini-demolab` | `google-gemini/demolab` (Apache-2.0): 3 skills from the Gemini team (no hooks) — `deep-research` (cited reports from parallel subagents that verify sources), `gemini-frontend-design` (web design tuned for Gemini 4) and `nano-banana-parallax` (scroll-driven 2.5D parallax sites from Nano Banana 3 transparent images). Installed with the upstream commands: the `google-gemini/demolab` marketplace for Claude Code (repo and global) and Codex (global, `demolab@demolab`), and `agy plugin install` for Antigravity (global). `nano-banana-parallax` needs Node 22+, `npm install` in its `scripts/` folder (`@google/genai`, `playwright`, `sharp`) and `npx playwright install chromium`, and calls the Gemini API with `GEMINI_API_KEY` (or `GOOGLE_API_KEY`); none of these are installed. OpenCode and Copilot CLI get only a skills CLI copy upstream, and VS Code Copilot has no plugin install command |
| Plugin | `plugin.microsoft-tokeneconomizer` | `microsoft/TokenEconomizer` (MIT): a hook plugin that cuts token costs by injecting repository facts learned from earlier sessions, leaving out tools a repository never uses and redirecting turns stuck in a failing loop. Installed for Claude Code (repo and global) from the `microsoft/TokenEconomizer` marketplace (`tokeneconomizer@tokeneconomizer`). Its 6 hooks (SessionStart, UserPromptSubmit, PostToolUse, PostToolUseFailure, Stop, SessionEnd) need Python 3.10+, which is not installed (`TE_PYTHON` names one). What it learns stays in `~/.tokeneconomizer` after removal. With the defaults the loop guard calls a model through `claude -p` (haiku by default), billed to your subscription or key; `loopguard=off` turns it off. Codex and Copilot CLI get only a local-clone install upstream and the GitHub marketplace path is unverified, Antigravity needs a `build_plugin.py` bundle and OpenCode a symlink, so those are not wired; VS Code Copilot has no plugin install command |
| Plugin | `plugin.pbakaus-impeccable`, `plugin.egonex-ai-understand-anything`, `plugin.heygen-com-hyperframes`, `plugin.hkuds-cli-anything` | Claude Code marketplace plugins (repo and global). The other CLIs are skipped for different reasons — impeccable's shared-skill edition (`skill.pbakaus-impeccable`, **pick one**) covers them, while Understand Anything offers Copilot CLI (global) a direct `copilot plugin install Egonex-AI/Understand-Anything:understand-anything-plugin` (how it appears in `copilot plugin list` was not measured) but other CLIs only a script that clones into the home directory, HyperFrames a separate install per CLI, and CLI-Anything scripts and manual copies, none of which can be wired as CLI commands. HyperFrames rendering needs Node.js 22+ and FFmpeg |
| MCP | `mcp.notion`, `mcp.supabase`, `mcp.vercel` | Remote URLs. Registered in Claude Code and OpenCode (repo and global), in VS Code Copilot (repo `.vscode/mcp.json`, global `~/.copilot/mcp-config.json`), and in Codex, Antigravity and Copilot CLI (global). Authentication (OAuth) happens the first time you use each CLI, and no secrets are committed |
| MCP | `mcp.graphify-labs-graphify`, `mcp.headroomlabs-ai-headroom` | stdio transport — requires `graphify-mcp` (`uv tool install "graphifyy[mcp]"`) and `headroom` (`uv tool install --python 3.13 "headroom-ai[proxy,mcp]"`) on PATH, respectively. graphify-mcp is installed with it when missing. graphify reads `graphify-out/graph.json` from the working directory; the `/graphify` skill that builds it is the item `skill.graphify-labs-graphify`, which is selected along with `mcp.graphify-labs-graphify` (upstream `graphify install --project --platform agents`, repo scope only) |
| MCP | `mcp.nanonets-graft` | stdio transport — `npx -y @nanonets/graft@latest mcp`, so nothing to install. Build the graph first with `graft build` (a gitignored `graft/`). The upstream `graft init` deep integration is not used because it edits files this repository manages. On Windows the `tree-sitter-kotlin` dependency needs a C++ toolchain, and Node 24 cannot compile it (upstream #400) |
| MCP | `mcp.ahujasid-blender` | stdio transport — `uvx mcp-for-blender`, so uv must be on PATH. The server talks to an addon inside Blender; install it once with `uvx mcp-for-blender install-addon` and enable it in Blender under Preferences → Add-ons (this tool does not touch Blender settings). A minimal anonymous usage record is sent by default; `DISABLE_TELEMETRY=true` turns it off. `skill.adithya-s-k-manim` copies the skills only; manim, ffmpeg and LaTeX, needed to render, are not installed |
| MCP | `mcp.had0yun-cozyclay` | stdio transport — `npx -y cozyclay mcp` from upstream `INSTALL_FOR_AGENTS.md` (`HaD0Yun/CozyClay`, AGPL-3.0, Node 22.19+, installs the MCP SDK on first run). Scene, camera and prompt tools run in memory without an editor; to move or capture the viewport, start the studio with `npx -y cozyclay` and open a Chromium tab. Both take live hub port 5184, so split them with `COZYCLAY_LIVE_PORT` when you run both. The official package sends anonymous usage counts (turn off with `cclay telemetry off`, `COZYCLAY_TELEMETRY=0` or `DO_NOT_TRACK=1`) |
| MCP | `mcp.wrong-nebula-sculta` | stdio transport — `npx -y -p sculta-3d sculta-mcp` from the upstream README (`wrong-nebula/sculta`, formerly `forma`, GPL-3.0, Node 18+). A WASM engine, so no other runtime and no network calls. File access is unrestricted by default, so confine it with a `--root` folder or `SCULTA_MCP_ROOT`; only `.blend` export uses an installed Blender (`BLENDER_BIN`). The repository `SKILL.md` is not installed |
| MCP | `mcp.zhouxiaoka-autoclip` | stdio transport — `uvx autoclip-mcp` from upstream `docs/MCP.en.md` (`zhouxiaoka/autoclip`, MIT, Python 3.11+). uv and `ffmpeg` must be on PATH and are not installed. The first run downloads the package (about 28MB) and can take tens of seconds, which may hit a startup timeout. Model keys come from the desktop app settings or `AUTOCLIP_API_KEY` (not needed with Ollama, LM Studio and local Whisper). The PyPI build carries no PostHog or Sentry keys, so it sends nothing. Instead of the upstream Claude and Codex plugins, the skill comes from `skill.zhouxiaoka-autoclip`; the `template-cloner` and `product-board` skills are not installed |
| Skill | `skill.obra-superpowers`, `skill.backnotprop-pstack`, `skill.google-labs-code-stitch-skills`, `skill.mattpocock-skills`, `skill.usestrix-strix`, `skill.epoko77-ai-im-not-ai`, `skill.leeandev-stop-slop-ko`, `skill.adithya-s-k-manim`, `skill.jakeschincariol-instagram-agent`, `skill.jakeschincariol-linkedin-agent`, `skill.iart-ai-iart-motion`, `skill.jakeschincariol-youtube-agent`, `skill.alibaba-open-code-review`, `skill.leonxlnx-earshot`, `skill.mromidev-blender-skills`, `skill.pkid9212-pixelbanana` | Copies one upstream's skills at once into the shared `.agents/skills` via `--skill '*'`. Removal picks its targets from the source records in `skills-lock.json`; global scope has no such record, so these are **repo scope only**. superpowers and mattpocock-skills allow **only one** of this and the plugin edition of the same upstream (the superpowers skill edition has no session-start injection). strix needs the `strix` binary on PATH, open-code-review (`alibaba/open-code-review`, 2 skills: native and delegate) also runs `npm i -g @alibaba-group/open-code-review` when `ocr` is not on PATH and removal leaves the CLI in place — it needs Git 2.41+, native mode needs an LLM provider set with `ocr config provider` (code goes to that provider; delegate mode uses the host agent's model with no key), PR mode needs Python 3 and an authenticated `gh`, which are not installed, and the upstream plugin slash commands are left out, and im-not-ai brings in the skills only, without the upstream subagents. stop-slop-ko brings in its 3 skills (stop-slop-ko, stakeholder-brief, jasoseo) only; the upstream hook that attaches the skill to document requests is Claude-plugin-only and stays out. pstack copies all 58 skills of the `backnotprop/pstack` mirror (entry point `poteto-mode`; the skills call each other, so none are left out), and its writing `unslop` skill shares a name with `skill.heydamir-unslop`, so **only one** of the two can be chosen. stitch-skills copies all 16 skills of `google-labs-code/stitch-skills` (upstream says they depend on each other); eight of them are named `stitch::<name>` and are stored in `stitch-<name>` directories, which removal finds by their `SKILL.md` name. They drive the Stitch MCP server, which this tool does not install: register it from stitch.withgoogle.com/docs/mcp/setup with your own endpoint and credentials. earshot (`Leonxlnx/earshot`, MIT) copies its 2 skills (earshot, real-sound) and also runs `uv tool install --python 3.12 "earshot @ git+https://github.com/Leonxlnx/earshot"` when `earshot` is not on PATH (earshot on PyPI is a different project; removal leaves the CLI in place). It does not install the `[listen]` extra (torch and transformers, plus two listening models of about 1.1 GB downloaded on first use) or ffmpeg (needed to write ogg or mp3 and to read video), and leaves out the upstream Claude plugin (the `earshot mcp` server and two commands); real-sound downloads recordings from Freesound and Mixkit. blender-skills (`mromidev/claude-blender-skills`, MIT) copies its 3 skills (blender-film, blender-forest, blender-car-film; blender-forest uses the bridge in blender-film) and does not install Blender 4.4+ (5.x for two of them), Python 3 with NumPy, SciPy and Pillow, ffmpeg, the Shakify add-on or scene assets; the scripts carry names from the original scenes and must be adapted, **⚠️ caution: `tools/bridge.py` executes any Python sent to `127.0.0.1:9876` without authentication and shares that default port with `mcp.ahujasid-blender` — close Blender when done and run only one**, `dl_ph.py` downloads from Poly Haven, and sound generation calls ElevenLabs only with `ELEVENLABS_API_KEY`. pixelbanana (`pkid9212/pixelbanana-skills`, MIT) copies its 2 skills (pixelbanana, pixelbanana-anim; the latter uses the pixelbanana tools). Instead of an API key it drives your signed-in Gemini web page through Claude in Chrome, so it needs Claude Code with the extension connected; Python 3.11+ with numpy, pillow and scipy is not installed. Results are written to `lab/Test/` inside the skill folder and show up as untracked files: add it to `.gitignore` or move it with `PIXELBANANA_WORK` |
| Skill | `skill.juliusbrussee-caveman`, `skill.leonxlnx-taste`, `skill.ibelick-extract-taste`, `skill.nexu-io-opengame`, `skill.zhouxiaoka-autoclip`, `skill.panniantong-agent-reach`, `skill.multica-ai-karpathy`, `skill.nutlope-hallmark`, `skill.cathrynlavery-diagram-design`, `skill.vercel-labs-agent-browser`, `skill.vercel-labs-find-skills`, `skill.anthropics-mcp-builder`, `skill.nidhinjs-prompt-master`, `skill.ayghri-i-have-adhd`, `skill.anthropics-eli5`, `skill.tt-a1i-archify`, `skill.pbakaus-impeccable`, `skill.remotion-dev-remotion`, `skill.iofficeai-officecli`, `skill.anthropics-html-plan`, `skill.heydamir-unslop`, `skill.rch4com-agent-handoff-manager`, `skill.vercel-labs-agent-desktop`, `skill.citrolabs-ego-lite`, `skill.jdhruv14-line-art-animation`, `skill.mromidev-animated-shorts`, `skill.lottiefiles-motion-design`, `skill.kstost-script-to-motion`, `skill.kajisho5-ffmpeg-skill`, `skill.kurbaitaev-ghost-editor`, `skill.agricidaniel-claude-shorts`, `skill.googlechrome-modern-web-guidance`, `skill.meta-astryx`, `skill.robonuggets-be-ambitious`, `skill.browser-use-video-use`, `skill.nvidia-skillevaluator`, `skill.nvidia-skillspector`, `skill.erkamyaman-rust-anything`, `skill.el4cteo-fast-anything`, `skill.kylezantos-design-motion-principles`, `skill.juneyaooo-rea-video`, `skill.hypit-ai-hypit`, `skill.xikhar-papercraft`, `skill.nyxera0x-blueprint`, `skill.moh4696-inkworks`, `skill.danielwh2-sprite-stacking`, `skill.motionsites-ai-motionsites`, `skill.cloudflare-security-audit`, `skill.cth9191-animate`, `skill.buildwithhanif-claude-animation`, `skill.phantomtonyt-data-story-charts`, `skill.phantomtonyt-system-diagram-animation`, `skill.moneymasteryhub-clipper-free`, `skill.moneymasteryhub-complete-history`, `skill.moneymasteryhub-engineering-failures`, `skill.moneymasteryhub-entire-history`, `skill.moneymasteryhub-finance-documentary`, `skill.moneymasteryhub-footage-editor`, `skill.moneymasteryhub-heist-dark-history`, `skill.moneymasteryhub-orbit-space`, `skill.moneymasteryhub-sleepy-story`, `skill.haydenschmitty-floorplan`, `skill.wheresryan22-anatomy`, `skill.elvarofficial-teardown`, `skill.andrewtdiz-anime-pilot`, `skill.fournarin-claymation`, `skill.alisa0808-vox-director`, `skill.asleworks-innerview`, `skill.aldegad-sprite-gen`, `skill.xikhar-pixelcore`, `skill.generalizingai-animated-documentary` | In repo scope, copies one skill into the shared `.agents/skills`, which every CLI sees (it can be committed and shared with the team); in global scope, puts it into the `claude-code`, `codex`, and `antigravity-cli` global paths. `skill.meta-astryx` (Meta's Astryx design system) is a pointer to the `astryx` command, so it also runs `npm i -g @astryxdesign/cli` (Node 22.13+) when `astryx` is missing and removal leaves the CLI in place; it does not add project packages or run `astryx init`. agent-browser, agent-desktop and ego-lite also install their app when it is missing (`npm i -g agent-browser` + `agent-browser install`, `npm i -g agent-desktop`, the upstream ego lite installer on Windows or `install.sh` on macOS) and removal leaves the app in place, officecli needs its own binary on PATH, impeccable downloads its engine into `~/.impeccable` on first run (**pick one** of it and `plugin.pbakaus-impeccable`), and Remotion needs a company license for larger for-profit organizations, `skill.panniantong-agent-reach` also installs the upstream release zip with `uv tool install` when `agent-reach` is not on PATH (the PyPI package of the same name is someone else's and is not used) but does not run `agent-reach setup`, which installs default channel tools and links the skill into every AI's global folder (the skill guides adding channels and logging in; removal deletes only the skill, so remove the CLI with `uv tool uninstall agent-reach`), `skill.nvidia-skillevaluator` also runs `uv tool install --python 3.13 skillevaluator` when `skillevaluator` is not on PATH but does not install the Tier 2/3 extras, scanners, Docker or an LLM key, `skill.nvidia-skillspector` (`NVIDIA/SkillSpector`, skill name skill-inspector) also runs `uv tool install --python 3.13 "skillspector @ git+https://github.com/NVIDIA/SkillSpector"` when `skillspector` is not on PATH (about 220 MB) but does not install the `[mcp]` extra, Docker image, OpenCode or Pi extensions or an LLM key (dependency checks send package names and versions to OSV.dev even with `--no-llm`; without it the CLI sends file contents to the LLM provider; on Windows `--output` is unsupported and WDAC can block native modules), `skill.erkamyaman-rust-anything` (`erkamyaman/rust-anything`) also runs `npm install -g rust-anything` when it is not on PATH (about 150 MB of prebuilt binaries; Windows ARM64 and other platforms without one need `cargo install rust-anything`) but does not install the Rust toolchain (cargo 1.97+), a C compiler (MSVC Build Tools on Windows) or the original language's runtime, and does not run `rust-anything setup`, register its MCP server or install the upstream plugins (recording runs the original's real code, and `--sandbox` works only on Linux and macOS), `skill.el4cteo-fast-anything` (`EL4CTEO/fast-anything`) also runs `npm install -g @el4cteo/fast-anything` when `fast-anything` is not on PATH (Windows ARM64 and other platforms without a binary need `cargo install fast-anything`) but does not install the Rust toolchain (1.85+, needed only for porting), the app runtime or a C/C++ compiler, and does not register its MCP server or install the `/fast` command or the upstream plugins (it runs the real app and records call arguments in `.fast/`, `enable` appends a block to the original module, and `go --agent` runs claude with edits auto-accepted and codex with `--full-auto`), `skill.juneyaooo-rea-video` also runs `uv tool install --python 3.13 "rea-video[ocr] @ git+https://github.com/JuneYaooo/rea-video"` when `rea-video` is not on PATH but does not install ffmpeg (the first run downloads about 216 MB of audio separation models, and turning on a VLM sends video clips to Gemini or the service you set), `skill.hypit-ai-hypit` copies only the skill and does not install the `@hypit/hypit` executable (npm, Node 22.15+), a HypiHub account or a model API key (the skill helps prepare them on first use; its modified Apache-2.0 license requires a commercial license for multi-tenant services and paid redistribution), `skill.xikhar-papercraft` loads three.js from a CDN and does not install Python 3, numpy or Pillow for its helper scripts (capture uses Playwright, measure uses ffmpeg), `skill.nyxera0x-blueprint` (`nyxera0x/blueprint`) builds a 3D house and a build film in Blender from a plan, sketch or references; it needs Blender 4.2+ (GPU recommended), Python 3 with pillow (plus opencv-python and numpy to read a plan) and ffmpeg, which are not installed, downloads CC0 materials from Poly Haven into `~/.blueprint/polyhaven`, calls ElevenLabs for music only when `ELEVENLABS_API_KEY` is set, and copies about 25 MB because the repository root is the skill (README GIFs in `docs/` included), `skill.moh4696-inkworks` (`Moh4696/inkworks-skill`) builds interactive three.js “how it works” pages drawn like an engineering sheet plus a 60 fps walkthrough clip (three.js bundled) and does not install Python 3 for the static server or playwright (+ `playwright install webkit`), ffmpeg, numpy and scipy for the tools, `skill.danielwh2-sprite-stacking` (`danielwh2/sprite-stacking`) carves four orthographic views into a slice strip for rotatable fake-3D pixel art (standalone `viewer.html`) and does not install Python 3 with Pillow and NumPy for the slicer script, `skill.motionsites-ai-motionsites` (`Motionsites-AI/claude-skill`, skill name motionsites-web-builder) builds landing pages and heroes by adapting one MotionSites design; its instructions and scripts are MIT but the 16 example designs and media are © MotionSites (usable for building sites, not redistributable as a collection), pages built from the media shelf link external media (CloudFront, motionsites.ai, others) and the first delivery message ends with a promotion link, it does not install Python 3 with Playwright for the screenshot script (it falls back to a Chrome on PATH or in the macOS Applications folder, without the QA report) and does not set up the MotionSites MCP (paid Unlimited), `skill.cloudflare-security-audit` (`cloudflare/security-audit-skill`) answers security questions by default and runs its six-phase audit (findings written outside the repository, validators need Node with the standard library only) only when a full audit, pen test or report is requested, executing target code only inside an OS sandbox, `skill.cth9191-animate` (`cth9191/animate`) makes canvas-drawn short videos in 7 styles and does not install Node 18+, Playwright (Chromium), ffmpeg or Python (faster-whisper, fixed to English, and NumPy); the upstream plugin manifests and root `docs/` are left out, `skill.buildwithhanif-claude-animation` (`buildwithhanif/claude-animation-skill`) makes hand-drawn 2D films and does not install ffmpeg or `@napi-rs/canvas` (run `npm install` in the skill folder); the upstream `examples/`, `docs/` and plugin manifests are left out, `skill.phantomtonyt-data-story-charts` and `skill.phantomtonyt-system-diagram-animation` each copy only that one of the five skills in `PHANTOMTONYT/motion-design-skills` (upstream `examples/` left out), do not install Node 22+ or ffmpeg, and fetch hyperframes (npx), GSAP (CDN) and Google Fonts when used, `skill.mromidev-animated-shorts` (`mromidev/claude-animated-shorts`, skill name cartoon-3d-short) copies about 36 MB because the repository root is the skill, about 18 MB of it third-party channel video frames (`references/frames`, `sheets`) that upstream says sit outside its MIT grant as “style study” material, its templates are an example that does not run as is (it imports a missing `bridge_world/Bridge` and loads Kenney `.glb` files that are not bundled), and it needs Remotion with `@remotion/three`, `three` and `postprocessing`, Python 3 (numpy, scipy, Pillow), ffmpeg and a TTS for narration, which are not installed, `skill.browser-use-video-use` copies `browser-use/video-use` with its `helpers/` scripts but does not install ffmpeg, the Python dependencies or the ElevenLabs API key it needs (footage audio goes to ElevenLabs for transcription), `skill.kurbaitaev-ghost-editor` and `skill.agricidaniel-claude-shorts` are marked `Claude only` (upstream calls them Claude Code skills and looks for them under `~/.claude/skills`), their runtime dependencies (ffmpeg, Whisper, OpenCV, PyTorch, `setup.sh`) are not installed by this tool, `skill.kajisho5-ffmpeg-skill` needs FFmpeg 6.1+ and Python 3.10+ first (its upstream `.claude/` development files come along inside `.agents/skills/ffmpeg-skill`), `skill.googlechrome-modern-web-guidance` copies only that skill from `GoogleChrome/modern-web-guidance` (its second skill, chrome-extensions, is not installed) and needs Node.js 22+ and network when used, and `skill.kstost-script-to-motion` installs from a temporary clone whose `SKILL.md` description is quoted, because upstream's frontmatter is invalid YAML and `skills add` skips it (in repo scope the temporary source is dropped from `skills-lock.json`), and `skill.moneymasteryhub-clipper-free`, `skill.moneymasteryhub-complete-history`, `skill.moneymasteryhub-engineering-failures`, `skill.moneymasteryhub-entire-history`, `skill.moneymasteryhub-finance-documentary`, `skill.moneymasteryhub-footage-editor`, `skill.moneymasteryhub-heist-dark-history`, `skill.moneymasteryhub-orbit-space`, `skill.moneymasteryhub-sleepy-story` (`MoneyMasteryHub/free-claude-video-skills`) download the upstream zip at install time, unzip it and quote the SKILL.md description before installing, because upstream ships the skills only as zips with invalid frontmatter YAML (in repo scope the temporary source is dropped from `skills-lock.json`); upstream has no LICENSE and allows making your own videos (monetised included) but not re-uploading or selling the skills. Each skill's `setup.sh`/`setup.ps1` (Python 3.10+ packages and faster-whisper; some also Node, Playwright or the Kokoro voice model) is not run by this tool but by the skill on first use, `skill.moneymasteryhub-entire-history` and `skill.moneymasteryhub-sleepy-story` ship only `setup.sh` so Windows needs Git Bash, `skill.moneymasteryhub-sleepy-story` fetches `MoneyMasteryHub/Music-Studio-for-Claude` into `~/.sleepy-story-studio` for its music (voice about 330 MB, instruments about 350 MB), `skill.moneymasteryhub-engineering-failures` installs only the skill and leaves the zip's studio folder (`CLAUDE.md`, `SETUP.md`, `episodes/`) behind, installing HyperFrames + GSAP with npm into a per-project `.toolchain`, and `skill.moneymasteryhub-finance-documentary` uses Pexels only when `PEXELS_API_KEY` is set, `skill.haydenschmitty-floorplan` (`haydenschmitty/floorplan`) copies only the `skills/floorplan` skill instead of the upstream Claude and Codex plugins (needs Node 18+ and git; the map is written to `floorplan/` in the codebase and the `CLAUDE.local.md` block is added only on request), its Ask bar runs `claude -p` (read-only tools) or `codex exec` (read-only sandbox), and the Floorplan Cloud launch email is sent only when you click Notify me (`FLOORPLAN_NO_PROMPTS=1` turns the question off), `skill.wheresryan22-anatomy` (`wheresryan22/anatomy`) copies the repository-root skill with its 8 examples and PDFs (about 27MB) and does not install Node 20.10+ or the Chrome or Chromium (`CHROME_PATH`) its checks, screenshots and printing use; publishing to the community gallery happens only when asked, and without `--submit` it only prints the git and gh commands, `skill.elvarofficial-teardown` (`elvarofficial/teardown`) copies the repository-root skill with its 3 example machines and sound samples (about 16MB) and does not install Node 20+, the npm packages and Chromium it needs before first use (run `npm install && npx playwright install chromium` in the skill folder), ffmpeg for video or Python 3 for sound (reinstalling or updating the skill deletes `node_modules`, so run `npm install` again), `skill.andrewtdiz-anime-pilot` (`andrewtdiz/anime-pilot`) copies only the `anime-character-in-code` skill (about 43KB) and does not install Python with Pillow for its comparison script or a rendering engine; the character code the skill points to (a Clay Engine project) and the reference pictures in `prompt/`, which the MIT license does not cover, are left out, `skill.fournarin-claymation` (`fournarin/claymation`) copies only the `claymation` skill (about 765KB) and does not install Node 22+, the npm packages its renderer needs (run `npm install` in the skill folder, about 40MB, and again after reinstalling or updating the skill) or ffmpeg for MP4, WebP and GIF (npm 12 or newer also needs `npm install-scripts approve gl` and `npm rebuild gl`, and the repository `.gitignore` should cover `node_modules/`); the upstream browser drawing page and gallery are left out, `skill.alisa0808-vox-director` (`alisa0808/vox-director`) copies the repository-root skill with its showcase videos (about 31MB) and does not install the paid Atlas Cloud API key (`ATLASCLOUD_API_KEY`) its generation uses, ffmpeg and ffprobe, or Python 3 with Pillow (plus numpy for the local keyframe engine and lip-sync check), `skill.asleworks-innerview` (`asleworks/innerview`) is a single Korean-language `SKILL.md` for a pre-work interview, fetched from upstream at install time because upstream has no LICENSE, `skill.aldegad-sprite-gen` (`aldegad/sprite-gen`) copies the repository-root skill with its docs and tests (about 72MB) and creates a `.venv` (Python 3.11+, Pillow, NumPy) inside the skill folder on first use (add it to `.gitignore`); it does not install the codex, grok, higgsfield or claude logins or the `XAI_API_KEY`, `ANTHROPIC_API_KEY` and `OPENAI_API_KEY` (only when chosen, billed per call) its generation uses, or ffmpeg, img2webp, node and rife-ncnn-vulkan, and `skill.xikhar-pixelcore` (`xikhar/pixelcore`) ships a WebGL2 engine whose scripts need Node 22+ and Chrome or Chromium, which are not installed (`ffmpeg` optional for MP4 and GIF), and `skill.generalizingai-animated-documentary` (`generalizingai/claude-animated-documentary-skill`) copies a Remotion starter that needs Node 18+, with narration through Python 3 and the paid ElevenLabs API (`ELEVENLABS_API_KEY`) and `ffmpeg` for mixing, none of which are installed (larger companies need a Remotion company license), and `skill.nexu-io-opengame` (the `skills` branch of `nexu-io/opengame`) copies only the `opengame` entry skill; the app that makes games (a clone of main, `npm ci`, the Studio build and registering `mcp.ts` as a stdio MCP server, with Node 22.18+, Git LFS, Chrome and FFmpeg) is not installed, the app updates itself from `origin/main` every 24 hours (`OPENMOTION_AUTO_UPDATE=0` turns that off), and paid media generation uses BYOK keys or an OpenDesign account |
| Skill | `skill.toyxyz-anime-character-ai-guide` | `toyxyz/Anime-Character-AI-Guide` (code MIT; guides, presets and meshes CC BY 4.0): the Face Lab toolkit for fitting a 3D anime face and body to reference drawings, plus a modelling guide. Repo scope only. Upstream has no `SKILL.md`, so this clones the whole repository (about 270MB) into `.agents/skills/anime-character-ai-guide` and adds a `SKILL.md` that points to the upstream `AGENTS.md`, which makes it a skill for every CLI. The folder goes into `.gitignore`, so each teammate installs it. The scripts need only Node.js 20+, with no hooks, API keys or network access. The modelling application for clothes, hair and accessories is not installed. The skill tells the agent to write results outside its folder, and removal stops if the folder holds files you added or changed. Credit upstream when you share a model that contains its mesh |
| Skill | `skill.opengsd-gsd` | Repo-scope install via `npx @opengsd/gsd-core --<runtime> --local` — claude→`.claude/commands`, codex→`.codex/skills`, opencode→`.opencode/skills`, copilot→`.github/skills`. Each runtime produces roughly 700 files. Antigravity has an upstream flag, but its install path has not been measured, so it is not wired |
| Skill | `skill.garrytan-gstack` | Clone + setup into the in-repository `.claude/skills/gstack` (bash required, `.gitignore` handled automatically). In a bootstrapped repository that path is a junction, so the files land in the shared `.agents/skills/gstack`, and Codex and OpenCode scan recursively, so they see the individual skills. Repo scope only |
| Skill | `skill.jmanico-grim-prompter` | Threat modeling library (`jmanico/grim-prompter`, MIT). The `threat-model` skill reads `runbook.md` and the prompts two levels above its real path, so copying only the skill folder does not work — in repo scope the repo is cloned (`--depth 1`) into `.agents/grim-prompter` and `.agents/skills/threat-model` links to the skill inside it (a Junction on Windows, a relative symlink elsewhere). Both paths go into `.gitignore`; update runs `git pull --ff-only`, and removal deletes the link, the clone and the `.gitignore` entries. Upstream installs into the home folder (`~/grim-prompter`), so there is no global variant. No scripts or external API |
| Config | `config.gitmessage.en`, `config.gitmessage.ko` | Writes the commit message template `.gitmessage.txt` to the repository root and points `git config --local commit.template` at it, and tells every agent CLI to follow it through `AGENTS.md` (and `CLAUDE.md`). **Only one of the English and Korean editions** can be chosen. It writes files itself, so it is repo scope only, and `--print` shows a one-line notice instead of commands |

### Apps installed separately

These are apps you clone and run from their own repository, not skill bundles, so they are
not installer items. Copying their skills into the shared folder loses the app's tools and
paths, and they stop working. Follow the upstream README to install.

| App | What it does | Needs | Install |
|---|---|---|---|
| [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) (AGPL-3.0) | Agent-driven video production pipeline | Python 3.10+, FFmpeg, Node 22.23.4+. Keys for paid generation services (HeyGen, ElevenLabs, …) | `git clone`, then `make setup`, and open your agent in that folder |
| [MiroFish](https://github.com/666ghj/MiroFish) (AGPL-3.0) | Web app that predicts reactions and outcomes with multi-agent simulation | An OpenAI-compatible LLM key and a Zep key (`.env`). From source: Node 18+, Python 3.11–3.12, uv | Fill in `.env`, then `docker compose up -d` (http://localhost:3000) or `npm run setup:all` and `npm run dev`. Simulations use many tokens |
| [Game-Anything](https://github.com/HKUDS/Game-Anything) (MIT) | Studio harness that builds browser games whose rules encode a concept you want to learn (35 skills and the `ga` CLI) | Node 20.10+, Git Bash on Windows. Chromium for automated browser checks, Python 3.10+ for the agent training API | `git clone`, then `npm install` and `bash scripts/install.sh <game workspace>`, which puts `ga`, the skills and `AGENTS.md` in that folder; open your agent there and say "Use ga-start to make a game about …". Use a dedicated folder, not the repository you develop in |
| [ARTEX](https://github.com/BaaRai/ARTEX) (AGPL-3.0) | Autonomous penetration testing platform (web console, multiple agents, findings with evidence). **Use it only on targets you own or have written permission to test.** This is the community continuation after the repository of the original author, Autumn-27, went away, and there are many forks, so check the source | Docker (Compose v2 and buildx), an Anthropic- or OpenAI-compatible LLM key, free ports 8787 and 8788. The runner container uses the Docker socket, which amounts to full control of the host; a dedicated machine or VM is recommended | `git clone`, then `./install.sh` (Git Bash on Windows), choose all-Docker and open http://localhost:8787. The first-run setup token is in `docker compose logs artex`. See the upstream `INSTALL.md` for details |
| [Stop-Artex-Against](https://github.com/JoasASantos/Stop-Artex-Against) (MIT) | Defensive kit against offensive AI agents such as ARTEX (an environment audit prompt, log hunting tools, web server configuration, Sigma, Suricata and YARA rules, decoys, incident response guides) | Python 3.9+. Only `soc_triage.py` needs the Anthropic SDK and an API key. Use it only on systems you own or are authorized to assess | `git clone`, open your agent in that folder and paste the prompt from `PROMPT.md` for a read-only audit. For web logs, run `python3 tools/artex_hunt.py <access.log>`. For the 4 Claude Code subagents, copy `ai-agents/subagents/*.md` to `.claude/agents/` in that folder. Start blocking rules in monitor mode |

### Operating principles

- **The ground truth for actual state is the scan** — every run decides by
  **only reading** each CLI's list commands (`claude plugin list --json`,
  `codex plugin list --json`, `codex mcp list --json`, `agy plugin list --json`,
  `agy mcp list`, `npx skills list -g --json`) and config files (`.mcp.json` and
  `~/.claude.json`, `opencode.jsonc`), so manual installs and removals are
  reflected accurately. `claude mcp list` is not used because it health-checks
  every server and is slow. A CLI whose list command fails (an expired login,
  for example) is shown as "could not read install state", and nothing is done
  to that CLI.
- **The install record (`.agent-kit/agent-setup.json`) is intent** — which
  version wired things up, which items you meant to pick, and whether managed
  files are still exactly as this tool wrote them. It does not replace the scan;
  it adds reproducibility and version pinning. It is committed, so teammates get
  the same result.
- `status` shows the difference between the two as `record only` / `repository
  only`.
- Items installed in only some CLIs are shown as `(partially installed)`, and
  submitting with the item still checked runs only the missing CLIs' commands.
- Run mode and `--print` come from the same command list — the commands shown
  on screen are the commands the installer runs.
- Adding a new item = 1 file in `agent-installer/lib/items/` (spreading the
  `marketplacePlugin`/`mcpServer`/`skillsAdd` helpers into `defineRecipe`;
  7 lines is enough for MCP).
- The `agent-installer/` folder is self-contained, so it works when copied into
  another repository.

### design.md library

Picks DESIGN.md documents — which AI agents read to generate consistent UI —
from [awesome-design-md](https://github.com/VoltAgent/awesome-design-md),
downloads them to `design-md/<provider>/<name>/DESIGN.md`, syncs them, and lets
you check them in a browser preview. Downloads are committed to git, so they are
shared with the team. The listing, cache, and install path are all scoped per
provider, so the same name from several providers coexists without conflict.

**You can install several at once.** Install paths split by `provider/name`, so
no matter how many you take they never overwrite each other. Inside the
DESIGN.MD tab they are grouped by category, and items without a classification
gather at the end under `Other`.

**License of the bundled copies.** For offline installation, copies of
awesome-design-md's DESIGN.md files ship inside the package. Upstream is MIT, and
MIT permits redistribution while requiring the copyright notice and permission
text to be included with the copies. That original text lives at
`agent-installer/lib/design-md/cache/awesome-design-md/LICENSE.md`, and the pack
test checks both the file's presence and its content so it cannot fall out of a
release.

Syncing and catalog refresh are run with `Enter` on the `[▶]` rows at the **top of
the DESIGN.MD tab** — they concern design.md only, so they live there rather than
on the Actions tab.

```bash
node agent-installer/install.mjs design --list        # catalog + install state
node agent-installer/install.mjs design --set stripe,vercel   # install the target set
node agent-installer/install.mjs design --preview stripe      # open the getdesign.md preview
node agent-installer/install.mjs design --sync=installed  # bring installs up to the latest source
node agent-installer/install.mjs design --sync=catalog   # refresh the available list and categories
node agent-installer/install.mjs design --sync=stale     # detect installs that diverged from source
```

- Preview opens the `https://getdesign.md/<name>/design-md` page in your OS
  default browser (the site provides its own light/dark theme; no download
  needed).
- The catalog is cached in `agent-installer/lib/design-md/catalog.json` so it
  works instantly offline, and is refreshed with `--sync=catalog` (or the sync
  menu).
- **Offline bundle**: 76 DESIGN.md files ship in
  `agent-installer/lib/design-md/cache/<provider>/` and are copied instantly at
  install time with no network (falling back to the network when not bundled).
  `--sync=installed` and stale-item updates skip the bundle and fetch the latest
  source. Regenerate the bundle with
  `cd agent-installer && npm run refresh-bundle`.
- **Duplicate handling**: `--set` and `--preview` accept `name` or
  `provider/name`. When the same name exists under several providers, you must
  specify `provider/name`.
- Adding a source = registering 1 provider in
  `agent-installer/lib/design-md/providers/`. That said, as shown below,
  **just placing a directory** gets it listed without a provider.

#### Including internal offline DESIGN.md files

They are searched and listed **from directory structure alone**, with no provider
code. A folder containing `DESIGN.md` is one item, and the path above it is the
category.

```text
<source>/<category…>/<name>/DESIGN.md
```

Use whichever of the two ways is more convenient.

```bash
# 1) Put it straight into the bundle cache — it travels with the installer when copied
agent-installer/lib/design-md/cache/internal/fintech/checkout/DESIGN.md

# 2) Point at an external path — connect an internal share or a separate repository as-is
node agent-installer/install.mjs design --list --design-dir internal=//nas/design
export AGENT_INSTALLER_DESIGN_MD_DIRS="internal=//nas/design"   # path separator: `;` on Windows, `:` on POSIX
```

- The file name may be either `DESIGN.md` or `design.md` (case-insensitive).
- Label, category, and description are filled in automatically **from the path
  plus the file content**. Frontmatter `title`/`name`/`category`/`description`
  takes precedence (even multi-KB frontmatter holding design tokens is read); if
  absent, the first heading becomes the label, the first paragraph the
  description, and the intermediate path the category (`internal` when there is
  none).
- When the same name exists under different categories (`web/button`,
  `mobile/button`), the later one gets the category as a prefix (`web-button`) so
  both are preserved, and you are told this happened.
- Local definitions use no network. Installing is a file copy, and
  `--sync=installed` treats the same directory as the source. There is no
  getdesign.md page, so the preview only shows a notice.
- If you omit the name, as in `--design-dir <path>`, the folder name becomes the
  source id, and a suffix like `-2` is appended if it collides with another or
  with a registered provider id (so internal items never leak out to an external
  network). `--sync=catalog` refreshes remote providers only, so it does not
  remove internal items.

## Files to put in a team repository

With `npx @rch4com/agent-setup` there is no need to commit the installer itself.
What gets committed is only the wiring output.

```text
AGENTS.md
CLAUDE.md
.agents/skills/
.claude/settings.json
.codex/config.toml
opencode.jsonc
```

In offline environments, or when you need a committed entry point, the existing
approach of committing `setup-agents.ps1`, `setup-agents.sh`, and
`agent-installer/` (excluding node_modules) still works.

Installing MCP items in repo scope makes Claude Code write `.mcp.json` and
OpenCode write the `mcp` key of `opencode.jsonc` — both meant to be committed
and shared with the team. If you installed `config.gitmessage.*`,
`.gitmessage.txt` and `.vscode/settings.json` are added too.

If `.claude/skills` is a local junction or symlink, Git and the operating system
may handle it differently (on Windows, git treats a junction as an ordinary
directory, so skills get committed twice). To prevent this, the script adds that
adapter path to `.gitignore` automatically. In other words, only
`.agents/skills` is committed, and each developer runs the bootstrap script to
create the adapter.
