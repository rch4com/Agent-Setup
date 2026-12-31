# Changelog

**English** · [한국어](AgentSetup-README-CHANGES.ko.md)

Newest entries come first. For detailed usage, see
[AgentSetup-README.md](AgentSetup-README.md).

## anime-character-ai-guide skill (2026-12-31, 3.6.0)

- **`skill.toyxyz-anime-character-ai-guide`.** `toyxyz/Anime-Character-AI-Guide` (code MIT; guides, presets and meshes
  CC BY 4.0). The Face Lab toolkit for fitting a 3D anime face and body to reference drawings, plus a modelling guide.
  Upstream has no `SKILL.md`, so this clones the whole repository (about 270MB) into
  `.agents/skills/anime-character-ai-guide` and adds a `SKILL.md` that points to the upstream `AGENTS.md`. Repo scope
  only. The folder goes into `.gitignore`, so each teammate installs it.
- **Not installed.** Node.js 20+ and the modelling application for clothes, hair and accessories.
- **Your work is protected.** Upstream tells the agent to write results inside the clone. The installed skill tells it
  to write them outside, and removal stops if the folder holds files you added or changed.
- **Watch out.** Credit upstream when you share a model that contains its mesh.
- **Verified.** `npm test` 779 passing, both launcher dry-runs and an idempotent second run of both launchers,
  repo-scope install, re-run, update, removal and stopped removal, and the face fit and low-poly body from the upstream
  example on Windows.
- **Not verified.** Calling the skill from each CLI, building a full character, and real installs on macOS and Linux.

## Marketing Skills plugin (2026-12-30, 3.5.0)

- **`plugin.coreyhaines31-marketingskills`.** `coreyhaines31/marketingskills` (MIT). A plugin with 53 marketing skills
  for copywriting, CRO, SEO, ads, pricing, email, launches and sales. Installed with the upstream marketplace commands
  for Claude Code (repo and global) and Codex (global). Run `product-marketing` first: it writes the product
  description (`.agents/product-marketing.md`) that the other skills read.
- **Not wired.** OpenCode, Antigravity and Copilot. Upstream points them to `npx skills add`, but 53 skills with common
  names such as `image`, `video` and `ads` would easily clash in the shared directory. VS Code has no command that
  installs plugins.
- **Watch out.** The 53 skill descriptions cost about 5,100 tokens in every session. Some scripts need Node 18+ or
  Python 3 (not installed) and contact the target site and public records. Some skills mention sponsor tools, marked
  with ◆.
- **Verified.** `npm test` 777 passing, both launcher dry-runs and an idempotent second run of both launchers,
  repo-scope install, re-run and removal for Claude Code, and a Codex install with the upstream commands run directly
  (53 skills).
- **Not verified.** A real global Claude Code install, installing and removing the Codex plugin through this installer,
  using the skills, and real installs on macOS and Linux.

## claymation skill (2026-12-29, 3.4.0)

- **`skill.fournarin-claymation`.** `fournarin/claymation` (MIT). A skill that makes stop-motion clay scenes, loops,
  web pages and small games in three.js code, with finger marks in the clay. Uses no downloaded 3D models and no video
  AI. Copies only about 765KB (no hooks, no API key). Supports repo and global scope.
- **Not installed.** The `npm install` to run in the skill folder before rendering (about 40MB), Node 22+, ffmpeg for
  MP4, WebP and GIF, and the upstream browser drawing page and gallery.
- **Watch out.** Reinstalling or updating the skill deletes `node_modules`, so run `npm install` again. If the
  repository `.gitignore` does not cover `node_modules/`, those 40MB become committable; the installer does not add
  that line.
- **Verified.** `npm test` 777 passing, both launcher dry-runs and an idempotent second run of both launchers,
  repo-scope install, re-run, update and removal, and a PNG render of an upstream example scene on Windows with Node 22.
- **Not verified.** A real global install, video output, approving the `gl` install script on npm 12, and making a new
  scene with an agent.

## anime-pilot skill, ARTEX and Stop-Artex-Against guidance (2026-12-28, 3.3.0)

- **`skill.andrewtdiz-anime-pilot`.** The `anime-character-in-code` skill from `andrewtdiz/anime-pilot` (MIT). A method
  for building an anime-style 3D character in code by measuring reference pictures, covering three.js, Unity, Godot,
  Unreal, Blender and Clay. Copies only about 43KB (no hooks, no API key). Supports repo and global scope.
- **Not installed.** Python and Pillow for the comparison script, the rendering engines, the upstream Clay Engine demo
  and character code, and the reference pictures in `prompt/`, which the MIT license does not cover.
- **Apps installed separately.** The README table now covers `BaaRai/ARTEX` (AGPL-3.0), an autonomous penetration
  testing platform, and `JoasASantos/Stop-Artex-Against` (MIT), a defensive kit against it. Both are used from a clone,
  so they are not installer items. Use them only on targets you own or are authorized to test.
- **Verified.** `npm test` 777 passing and both launcher dry-runs. For `anime-pilot`, an idempotent second run of both
  launchers, repo-scope install, re-run and removal, and a run of the installed `compare.py`.
- **Not verified.** A real global install of `anime-pilot` and building a character with it, installing or running
  ARTEX, and the detection quality and rules of Stop-Artex-Against.

## teardown skill (2026-12-27, 3.2.0)

- **`skill.elvarofficial-teardown`.** `elvarofficial/teardown` (MIT). A skill that turns a real machine (an engine, a
  landing gear, a walking linkage) into an interactive 3D simulator you can take apart, as one offline HTML page, and
  can record it to a 60 fps video. Copies about 16MB, 3 example machines included (no hooks, no API key). Supports
  repo and global scope.
- **Not installed.** Node 20+, ffmpeg (video) and Python 3 (sound). Before first use, run
  `npm install && npx playwright install chromium` in the copied skill folder. Reinstalling or updating the skill
  deletes `node_modules`, so run `npm install` again afterwards.
- **Verified.** `npm test` 777 passing, both launcher dry-runs and an idempotent second run, repo-scope install,
  re-run and removal, and a build of the upstream `v8-live` example.
- **Not verified.** A real global install, video and sound rendering, and the built page in a browser.

## Product, design and security principles (2026-12-26, 3.1.0)

- **Nine project documents.** The bootstrap also creates `docs/product.md`, `docs/design.md` and
  `docs/security.md`, which keep the product, design and security principles next to the code so that agents do not
  have to guess. Like the other documents they are drafts with `Status: draft` and an Interview guide, in English and
  Korean.
- **`AGENTS.md` guidance.** A "Product, design, and security principles" section says which document to read before
  which kind of change, and what to do when a request conflicts with a principle. The `docs/review.md` checklist and
  the `README.md` link list mention the documents too.
- **Existing repositories.** The next `bootstrap` or `update` adds the three documents and the new `AGENTS.md`
  section. Because there are drafts again, a "Document interview" section deleted after the interview comes back. A
  hand-written `docs/design.md` (or the other two) keeps its content and gets only the missing sections; to prevent
  that, add `> Status: ready` under its title first.
- **`mcp.ahujasid-blender` note corrected.** The upstream license is now given as GPL-3.0 (since 2.4.0), and the note
  adds the step of enabling the addon in Blender under Preferences → Add-ons.
- **Verified.** `npm test` 777 passing, both launcher dry-runs, and both launchers run twice in scratch repositories
  with an idempotent second run.
- **Not verified.** Whether agents read the documents and interview as the new section says, and the launchers on
  macOS and Linux.

## Item ids show the author (2026-12-18, 3.0.0)

- **Renamed ids.** The ids and `lib/items/` file names of 111 upstream items now follow `<category>.<owner>-<name>`
  (for example `skill.open-code-review` → `skill.alibaba-open-code-review`), so a same-named item from another
  author can be added later without a collision. `mcp.notion`, `mcp.supabase`, `mcp.vercel`,
  `plugin.mattpocock-skills` and `skill.mattpocock-skills`, whose names already start with the owner, and
  `config.gitmessage.*` keep their ids.
- **Compatibility.** Install state is detected on every run, so installed items are still recognized. Scripts that
  pass an old id to `--set` must switch to the new id.
- **Verification.** `npm test` 776 passed. A new test checks that each file name equals its id and starts with the
  upstream GitHub owner.

## pixelbanana, DemoLab, innerview, TokenEconomizer and sprite-gen (2026-12-15, 2.39.0)

- **`skill.pixelbanana`.** `pkid9212/pixelbanana-skills` (MIT). Two skills (pixelbanana, pixelbanana-anim) that
  make exact N×N pixel art and sprite sheets with Gemini (Nano Banana). pixelbanana-anim uses the pixelbanana tools,
  so both are installed together, repo scope only. Instead of an API key they drive the Gemini web page through
  Claude in Chrome, so Claude Code with the extension connected is needed; Python 3.11+ with numpy, pillow and scipy
  is not installed. Results are written to `lab/Test/` inside the skill folder.
- **`plugin.demolab`.** `google-gemini/demolab` (Apache-2.0). A plugin with three skills from the Gemini team
  (deep-research, gemini-frontend-design, nano-banana-parallax). Installed from the marketplace for Claude Code
  (repo and global) and Codex (global), and with `agy plugin install` for Antigravity (global). nano-banana-parallax
  needs Node 22+, its npm dependencies, Chromium and `GEMINI_API_KEY`, none of which are installed.
- **`skill.innerview`.** `asleworks/innerview`. A Korean-language skill that interviews you for purpose,
  assumptions and taste before work starts. Upstream has no LICENSE, so it is fetched from upstream at install time.
- **`plugin.tokeneconomizer`.** `microsoft/TokenEconomizer` (MIT). A hook plugin that cuts token costs with learned
  repository facts, tool pruning and a failure-loop guard. Installed for Claude Code (repo and global) from the GitHub
  marketplace. It needs Python 3.10+, its loop guard calls a model through `claude -p` (haiku) by default, which is
  billed, and `~/.tokeneconomizer` stays after removal. Codex, Copilot CLI, Antigravity and OpenCode are not wired
  because their upstream paths were not verified.
- **`skill.sprite-gen`.** `aldegad/sprite-gen` (Apache-2.0). A skill for 2D game sprites, animation atlases,
  images, logos and short clips (about 72MB). It creates a `.venv` in the skill folder on first use; the logins and
  API keys its generation uses and ffmpeg, img2webp, node and rife-ncnn-vulkan are not installed.
- **Verified.** `npm test` 775 passing, both launcher dry-runs, and in a scratch repository a repo-scope install,
  idempotent rerun and removal of all five. TokenEconomizer also ran `status` after install.
- **Not verified.** Global scope, real Codex and Antigravity installs (demolab), generating with each skill, macOS
  and Linux.

## Vox Director (2026-12-11, 2.38.0)

- **`skill.vox-director`.** `alisa0808/vox-director` (MIT). A skill that turns one topic (or a talking-head
  video, or a single photo of a person or product) into a finished Vox-style paper-collage explainer or ad video
  with script, collage keyframes, motion, voice-over, music and captions (no hooks). The skill is the repository
  root, so about 31MB, showcase videos included, is copied into the shared `.agents/skills`. The paid Atlas
  Cloud API key (`ATLASCLOUD_API_KEY`) its generation uses, ffmpeg and ffprobe, and Python 3 with Pillow (plus
  numpy for the local keyframe engine and lip-sync check) are not installed.
- **Verified.** `npm test` 775 passing, both launcher dry-runs, and in a scratch repository a repo-scope install
  and an idempotent rerun.
- **Not verified.** Global scope, removal, generating a video with an API key, macOS and Linux.

## Anatomy (2026-12-10, 2.37.0)

- **`skill.anatomy`.** `wheresryan22/anatomy` (MIT). A skill that turns a technical idea into a real machine and
  draws it as an interactive isometric SVG figure built from many small parts (WebGL shaders, 3D turning and A4
  PDF printing included; no hooks). The skill is the repository root, so about 27MB, 8 examples and their PDFs
  included, is copied into the shared `.agents/skills`. Node 20.10+ and the Chrome or Chromium (`CHROME_PATH`)
  used for checks, screenshots and printing are not installed. Publishing to the community gallery happens only
  when asked, and without `--submit` it only prints the git and gh commands.
- **Verified.** `npm test` 775 passing, both launcher dry-runs, and in a scratch repository a repo-scope install
  and an idempotent rerun.
- **Not verified.** Global scope, removal, drawing a figure with the skill and its Chrome checks, macOS and Linux.

## text-to-cad (2026-12-10, 2.36.0)

- **`plugin.text-to-cad`.** `earthtojake/text-to-cad` (MIT). Nine skills (no hooks) that design 3D parts and
  assemblies from a sentence as build123d Python and export STEP, STL, 3MF, GLB or DXF, with manufacturability
  checks, stress checks, drawings, renders, KiCad boards, slicing and URDF/MJCF. Installed from the upstream
  `latest` branch marketplace for Claude Code (repo and global), Codex (global, with the `cad` MCP) and Copilot CLI
  (global), and from `main` for Antigravity (global). When `cad` is not on PATH, `uv tool install cad` runs too
  (removing deletes only the plugin). The upstream one-line installer, which edits PATH, installs into every
  agent app and turns on auto-updates, is not used. `cad` sends usage stats by default (`DO_NOT_TRACK=1`), and
  Windows 11 needs Smart App Control turned off.
- **Verified.** `npm test` 775 passing, both launcher dry-runs, and in a scratch repository a Claude Code repo-scope
  install, an idempotent rerun, `--list` and removal; `cad` 0.11.24 installed into an isolated uv tool folder.
- **Not verified.** Real Codex, Copilot and Antigravity installs, global scope, the first `cad` model build (a
  kernel of about 620MB), macOS and Linux.

## Agent Reach (2026-12-09, 2.35.0)

- **`skill.agent-reach`.** The `agent-reach` skill from `Panniantong/Agent-Reach` (MIT) for read-only search
  and reading across X, Reddit, YouTube (transcripts), GitHub, Bilibili, Xiaohongshu, V2EX and more. The skill
  calls the CLI, so when `agent-reach` is not on PATH the upstream release zip is installed with
  `uv tool install` (the PyPI package of the same name is a different project and is not used). `agent-reach
  setup`, which installs default channel tools and links the skill into every AI's global folder, is not run.
  Removal deletes only the skill; remove the CLI with `uv tool uninstall agent-reach`.
- **Game-Anything guidance.** `HKUDS/Game-Anything` skills depend on the `ga` CLI and package templates in
  the workspace, so it is listed under "Apps installed separately" with install steps instead of as an item.
- **Verified.** `npm test` 774 passing, dry-run of both launchers; install, idempotent rerun, `--list` and
  removal in a scratch repository; release-zip install, `version` and `upgrade` in an isolated uv tool folder.
- **Not verified.** Whether `uv tool upgrade` follows a new release, global-scope installs, and installs on
  macOS and Linux.

## OpenGame, Sculta and AutoClip (2026-12-08, 2.34.0)

- **`skill.opengame`.** Copies only the `opengame` entry skill from the lightweight `skills` branch of
  `nexu-io/opengame` (Apache-2.0) into the shared `.agents/skills` (no hooks). The app that builds browser games
  (a clone of main, `npm ci`, the Studio build and registering `mcp.ts` as a stdio MCP server, with Node 22.18+,
  Git LFS, Chrome and FFmpeg) is not installed; the skill walks the agent through it. The `opendesign`,
  `openmotion-game` and `openmotion-media` skills on the same branch are left out.
- **`mcp.sculta`.** Registers the headless 3D modeling engine from `wrong-nebula/sculta` (formerly `forma`,
  GPL-3.0) as `npx -y -p sculta-3d sculta-mcp` (stdio, Node 18+). It is WASM, so no other runtime and no
  network calls. File access is unrestricted by default; confine it with `--root` or `SCULTA_MCP_ROOT`.
- **`mcp.autoclip` and `skill.autoclip`.** The official MCP server of `zhouxiaoka/autoclip` (MIT),
  `uvx autoclip-mcp` (Python 3.11+, needs uv and `ffmpeg`), and its `autoclip` usage skill. Installed
  separately instead of the upstream plugin so every CLI can use them. The PyPI build carries no PostHog or
  Sentry keys, so it sends nothing. `template-cloner` and `product-board` are not installed.
- **Verified.** `npm test` 774 passing, dry-run of both launchers; per item in a scratch repository: install,
  idempotent rerun, `--list` and removal. `sculta-mcp` (4 tools) and `autoclip-mcp` (21 tools) answered
  `tools/list`.
- **Not verified.** Global-scope installs, installing and connecting the OpenGame app, real modeling or
  clipping jobs, and installs on macOS and Linux.

## Extract Taste (2026-12-08, 2.33.0)

- **`skill.extract-taste`.** `extract-taste` from `ibelick/skills` (MIT). Turns a visual reference (a website,
  image, video or app) into a canvas of its palette, fonts, type scale, signature moment and key elements
  rebuilt in real code under `taste/<source>/`. Copies only this skill into the shared `.agents/skills` (no
  hooks, about 95KB); the other 13 skills and the plugin files are not installed. Chrome, Edge or Chromium for
  the measure script and ffmpeg for video are not installed.
- **Verified.** `npm test` 774 passing, dry-run of both launchers; install, `--list` and removal in a scratch
  repository.
- **Not verified.** Idempotent second launcher run, measuring a real site with the skill, and installs on
  macOS and Linux.

## anidoodle (2026-12-07, 2.32.0)

- **`plugin.anidoodle`.** `alexgreensh/anidoodle` (Apache-2.0). A plugin with one skill that draws stills,
  drawing timelapses, films, explainers and interactive web animations in code, in 32 styles or 3D, with
  scores composed in code. Installed as a marketplace plugin for Claude Code (repo and global) and Codex
  (global). No hooks or MCP; the Claude marketplace fetches the whole repository (about 71MB). Node 20+, the
  engine's npm install and Chromium, ffmpeg, the optional instrument sound pack, narration (kokoro-tts or
  `OPENAI_API_KEY`/`ELEVENLABS_API_KEY`) and whisper.cpp are not installed. OpenCode, Antigravity and
  Copilot get only a manual copy of the skill folder upstream, so they are not wired.
- **Verified.** `npm test` 774 passing, dry-run of both launchers; Claude repo install, idempotent rerun and
  removal in a scratch repository; `codex plugin add`, `list` and `remove` run by hand.
- **Not verified.** Codex global install through the installer, engine rendering and narration, and installs
  on macOS and Linux.

## pixelcore and Animated Documentary (2026-12-06, 2.31.0)

- **`skill.pixelcore`.** `xikhar/pixelcore` (MIT). Builds lit, layered, moving pixel art scenes, games,
  loops, posters, UI screens and characters on a bundled zero-dependency WebGL2 engine. Its scripts need
  Node 22+ and Chrome or Chromium (ffmpeg optional for MP4 and GIF); the installer installs none of these.
  The skill folder is about 16MB including its gallery.
- **`skill.animated-documentary`.** `generalizingai/claude-animated-documentary-skill` (MIT). Makes a 3 to
  12 minute true-story cartoon documentary in Remotion code. On first use the skill copies its Remotion
  starter into the working folder and runs `npm install` (Node 18+); narration uses Python 3 and the paid
  ElevenLabs API (`ELEVENLABS_API_KEY`), and mixing uses ffmpeg. The installer installs none of these.
  Larger companies need a Remotion company license.
- **Verified.** `npm test` 774 passing, dry-run of both launchers; install, idempotent rerun and removal of
  both items in a scratch repository.
- **Not verified.** pixelcore's `selftest.mjs` and rendering, the Animated Documentary starter install,
  Remotion render and ElevenLabs narration, and installs on macOS and Linux.

## Video skills and Floorplan (2026-12-03, 2.30.0)

- **Nine video skills.** `skill.clipper-free`, `skill.footage-editor`, `skill.complete-history`,
  `skill.entire-history`, `skill.finance-documentary`, `skill.heist-dark-history`, `skill.orbit-space`,
  `skill.engineering-failures` and `skill.sleepy-story` from `MoneyMasteryHub/free-claude-video-skills`.
  Upstream ships the skills only as zips with invalid SKILL.md frontmatter YAML, so the new `zipSkillAdd`
  downloads and unzips the zip at install time, quotes the description and adds the local folder (in repo
  scope the temporary source is dropped from `skills-lock.json`). Upstream has no LICENSE and allows only
  making your own videos, not re-uploading or selling the skills; the installer bundles no copy. Each skill
  runs its own setup on first use.
- **`skill.floorplan`.** `haydenschmitty/floorplan` (MIT). Draws an interactive plain-English map of an
  app's codebase. It has no hooks and its plugin holds a single skill, so it is installed as a shared skill
  instead of the Claude and Codex plugins, and all six CLIs see it.
- **Verified.** `npm test` 774 passing, dry-run of both launchers; install, idempotent rerun and removal of
  footage-editor, engineering-failures and floorplan in a scratch repository.
- **Not verified.** Installer runs of the other seven video skills (only checked that `skills add --list`
  finds all nine in the unzipped files), unzipping on macOS and Linux, the skills' setup and rendering, and
  building a Floorplan map.

## PM Skills (2026-12-02, 2.29.0)

- **`plugin.pm-skills`.** `phuryn/pm-skills` (MIT). 69 product-management skills and 37 workflow
  commands, installed as all 8 marketplace plugins into Claude Code (repo and global) and Codex
  (global; skills only, because Codex plugins expose no commands). The retired `pm-ai-shipping`
  shell is left out. OpenCode, Antigravity and Copilot are not wired: upstream offers them only a
  manual copy, and the skill names (such as `code-review`) would clash in the shared directory.
- **Verified.** `npm test` 773 passing, dry-run of both launchers; install, idempotent rerun and
  removal at Claude Code repo scope in a scratch repository; `codex plugin add`/`remove` from the
  marketplace with the plugin ids the detector reads.
- **Not verified.** Claude Code global install through the installer, macOS and Linux.

## Fast Anything (2026-11-30, 2.28.0)

- **`skill.fast-anything`.** `EL4CTEO/fast-anything` (MIT). Profiles an app, ports only its slow
  functions to Rust and checks them against recorded real calls. Also runs
  `npm install -g @el4cteo/fast-anything` when it is not on PATH. The Rust toolchain (1.85+), the
  app runtime, a C/C++ compiler, the MCP server and the upstream plugins are not installed.
- **Verified.** `npm test` 773 passing, dry-run and idempotent double run of both launchers;
  install, idempotent rerun and removal in a scratch repository; scan, port, verify, enable and
  disable of the Python example on Windows with CLI 0.9.0.
- **Not verified.** Real global install, macOS and Linux installs, languages other than Python,
  `go --agent`.

## Four motion graphics skills (2026-11-29, 2.27.0)

- **`skill.animate`.** `cth9191/animate` (MIT), procedural canvas short videos in 7 styles.
  Playwright, ffmpeg, faster-whisper (fixed to English) and NumPy are not installed.
- **`skill.claude-animation`.** `buildwithhanif/claude-animation-skill` (MIT), hand-drawn 2D
  animation. ffmpeg and `@napi-rs/canvas` (`npm install` in the skill folder) are not installed.
- **`skill.data-story-charts` and `skill.system-diagram-animation`.** Two of the five skills in
  `PHANTOMTONYT/motion-design-skills` (MIT). Node 22+ and ffmpeg are not installed; hyperframes,
  GSAP and Google Fonts are fetched on use.
- **Verified.** `npm test` 773 pass, both launcher dry runs and idempotent second runs, scratch
  repo install, idempotent rerun and removal of all four, and a build of the `animate` cut-paper demo.
- **Not verified.** MP4 rendering, real global installs; macOS and Linux installs.

## Blender Skills and highlighted cautions (2026-11-29, 2.26.0)

- **`skill.blender-skills`.** `mromidev/claude-blender-skills` (MIT), 3 skills (blender-film,
  blender-forest, blender-car-film) that plan, build and render Blender films. Blender, Python
  packages, ffmpeg, the Shakify add-on and scene assets are not installed. Repository scope only.
- **Highlighted cautions.** An item with an `item.<id>.caution` string shows it above its
  description in the detail panel, in bold red (marked with `!` when color is off). Blender Skills
  is the first: its bridge runs any Python sent to `127.0.0.1:9876` without authentication and
  shares the port with `mcp.blender`.
- **Verified.** `npm test` 773 pass, both launcher dry runs, scratch repo install, idempotent
  rerun, `--list` and removal for Blender Skills.
- **Not verified.** Running the scripts or rendering in Blender; macOS and Linux installs.

## earshot, MotionSites, SkillSpector and Rust Anything (2026-11-29, 2.25.0)

- **`skill.earshot`.** `Leonxlnx/earshot` (MIT), 2 skills that render sound effects in code and
  listen to sound. Also runs `uv tool install` from git when `earshot` is not on PATH. The
  `[listen]` extra and ffmpeg are not installed. Repository scope only.
- **`skill.motionsites`.** `Motionsites-AI/claude-skill`. Builds landing pages from a real
  MotionSites design. Instructions and scripts are MIT; examples and media are © MotionSites and
  may not be redistributed as a collection, so they come from upstream at install time.
  Playwright and the paid MotionSites MCP are not installed.
- **`skill.skillspector`.** `NVIDIA/SkillSpector` (Apache-2.0), skill name skill-inspector.
  Checks whether a skill is safe to install. Also runs `uv tool install --python 3.13` from git
  when `skillspector` is not on PATH. Dependency checks query OSV.dev even with `--no-llm`.
- **`skill.rust-anything`.** `erkamyaman/rust-anything` (MIT or Apache-2.0). Ports code to Rust
  one unit at a time, checked against the recorded original. Also runs
  `npm install -g rust-anything` when it is not on PATH. The Rust toolchain (cargo 1.97+), C
  compiler and language runtimes are not installed, and the MCP server is not registered.
- **Verified.** `npm test` 772 pass, both launcher dry runs; scratch repo install, idempotent
  rerun and removal for MotionSites, SkillSpector and Rust Anything; a SkillSpector static scan
  and Rust Anything `analyze` and `doctor` on Windows.
- **Not verified.** A real port with Rust Anything, SkillSpector LLM analysis, global scope
  installs, macOS and Linux. earshot was not reinstalled for this release.

## Security Audit and upstream corrections (2026-11-27, 2.24.0)

- **`skill.security-audit`.** `cloudflare/security-audit-skill` (MIT). Answers security
  questions and partial reviews; runs a six-phase audit only when a full audit, pentest or report
  is requested, and writes results outside the repository. Its validator scripts use only the
  Node standard library. No hooks, API keys or external network calls.
- **Upstream corrections.** archify is Apache-2.0 (MIT before upstream commit 82c7e0f);
  hallmark has no study verb and ships 50 themes; the hyperframes bundle has 9 skills, not 21.
- **Verified.** `npm test` 772 pass, both launcher dry runs, scratch repo install, idempotent
  rerun, `--list` and removal for Security Audit.
- **Not verified.** Running an actual audit with the skill.

## Agency Agents, Sprite Stacking and usage examples (2026-11-27, 2.23.0)

- **`plugin.agency-agents`.** `msitarzewski/agency-agents` (MIT): 283 Claude Code subagents in
  18 divisions. Upstream has no `SKILL.md` or plugin manifest, so it is cloned to
  `.agents/agency-agents` and each division in `divisions.json` is linked into
  `.claude/agents/agency-agents/<division>` (Junction on Windows); both paths are gitignored.
  `integrations/` is not linked because it registers Backend Architect twice. Repository scope,
  Claude Code only. All 283 descriptions sit in Claude's agent list and use context.
- **`skill.sprite-stacking`.** `danielwh2/sprite-stacking` (MIT). Carves four orthographic
  views into a slice strip and renders rotatable fake-3D pixel art for web Canvas, Godot, Unity or
  Phaser, with a standalone `viewer.html`. Python 3 with Pillow and NumPy for the slicer script is
  not installed.
- **Usage examples in the detail panel.** Each of the 68 skill and plugin items ends with a
  one-line intro and three first-use prompts (en, ko). Skill and command names were checked
  against upstream `SKILL.md` and `commands/`.
- **Verified.** `npm test` 772 pass, both launcher dry runs, scratch repo install, idempotent
  rerun, update and removal for both items. A new Claude Code session saw the Agency agents through
  the division links.
- **Not verified.** Carving or rendering a stack with the skill; Agency agents on the global scope
  (not offered).

## Inkworks (2026-11-26, 2.22.0)

- **`skill.inkworks`.** `Moh4696/inkworks-skill` (MIT). Builds interactive three.js “how it
  works” pages for a machine (engine, pump, lock) drawn like an engineering sheet, with
  ink-outlined parts and numbered balloons you can pause, step and orbit, plus a 60 fps walkthrough
  clip and a synthesised sound track. three.js is bundled. Python 3 for the static server and
  playwright (+ `playwright install webkit`), ffmpeg, numpy and scipy for the tools are not
  installed. The upstream plugin manifests, `install.sh` and `examples/` images are left out.
- **Verified.** `npm test` 771 pass, both launcher dry runs, scratch repo install, idempotent
  rerun and removal.
- **Not verified.** Building a page or recording a clip with the skill.

## Animated Shorts records (2026-11-26, 2.21.1)

- **`skill.animated-shorts`.** No behavior change; the records are filled in. At upstream commit
  e3b817b the repository root is the skill, so about 36 MB is copied, about 18 MB of it
  (`references/frames`, `sheets`) third-party channel video frames that upstream says sit outside
  its MIT grant as “style study” material. The templates are an example that does not run as
  is, and Remotion with `@remotion/three`, `three` and `postprocessing`, Python 3 (numpy, scipy,
  Pillow), ffmpeg and a narration TTS are not installed.
- **Verified.** `npm test` 771 pass, both launcher dry runs.

## Blueprint and Open Code Review (2026-11-26, 2.21.0)

- **`skill.blueprint`.** `nyxera0x/blueprint` (MIT). Turns a floor plan, a pen sketch or
  reference images into a Blender scene script that renders a photoreal 3D house and a film of it
  building itself part by part. Blender 4.2+ (GPU recommended), Python 3 with pillow
  (opencv-python and numpy to read a plan) and ffmpeg are not installed. CC0 materials download
  from Poly Haven; music uses ElevenLabs only when `ELEVENLABS_API_KEY` is set. The repository
  root is the skill, so about 25 MB is copied, README GIFs included.
- **`skill.open-code-review`.** `alibaba/open-code-review` (Apache-2.0). Two AI code review
  skills — `open-code-review` (native: the LLM provider configured for OCR reviews) and
  `open-code-review-delegate` (your agent's model reviews, no API key). Also runs
  `npm i -g @alibaba-group/open-code-review` when `ocr` is not on PATH; removal leaves the CLI.
  Needs Git 2.41+; Python 3 and an authenticated `gh` for PR mode are not installed. Repo scope
  only.
- **Verified.** `npm test` 771 pass, both launcher dry runs, scratch repo install, idempotent
  rerun and removal for both (`ocr` v1.14.4 installed and `ocr review --preview` ran).
- **Not verified.** Blender rendering, an OCR native-mode review (needs a provider), the skills
  running inside each CLI.

## Grim Prompter, CozyClay and Papercraft (2026-11-25, 2.20.0)

- **`skill.grim-prompter`.** `jmanico/grim-prompter` (MIT). Reads a repository read-only and
  writes an evidence-backed threat model to `threat-model/`. The skill finds its library root two
  levels above its real path, so the repository is cloned into `.agents/grim-prompter` and
  `.agents/skills/threat-model` is linked to it (a junction on Windows). Both paths go into
  `.gitignore`; repo scope only.
- **`mcp.cozyclay`.** `HaD0Yun/CozyClay` (AGPL-3.0). Registers `npx -y cozyclay mcp`
  (Node 22.19+) as an MCP server, as upstream `INSTALL_FOR_AGENTS.md` describes. Moving the
  viewport needs the studio (`npx -y cozyclay`) and a Chromium tab started by the user; if both
  claim port 5184, split them with `COZYCLAY_LIVE_PORT`. Turn off anonymous telemetry with
  `COZYCLAY_TELEMETRY=0`.
- **`skill.papercraft`.** `xikhar/papercraft` (MIT). Builds games, scenes, web pages and videos
  in a pop-up book papercraft style. three.js loads from a CDN; Python 3, numpy and Pillow for the
  helper scripts (capture uses Playwright, measure uses ffmpeg) are not installed.
- **Verified.** `npm test` 771 pass, both launcher dry runs, scratch repo install, idempotent
  rerun and removal for all three (for grim-prompter, `runbook.md` sits two levels above the
  link's real path).
- **Not verified.** CozyClay MCP server actually starting, the skills running inside each CLI.

## Motion principles, rea-video and Hypit skills (2026-11-24, 2.19.0)

- **`skill.design-motion-principles`.** `kylezantos/design-motion-principles` (MIT). Two
  modes: Create builds UI motion, Audit reviews existing animation and writes an HTML report.
  Markdown only, no scripts or external API.
- **`skill.rea-video`.** `JuneYaooo/rea-video` (Apache-2.0). Reverse-engineers a video shot by
  shot and writes a remake plan. Also runs
  `uv tool install --python 3.13 "rea-video[ocr] @ git+https://github.com/JuneYaooo/rea-video"`
  when `rea-video` is not on PATH (it is not on PyPI; 3.13 avoids the OCR extra's opencv
  conflict). Does not install ffmpeg. The first run downloads about 216 MB of audio separation
  models, and turning on a VLM sends video clips to an external service.
- **`skill.hypit`.** `hypit-ai/hypit` (modified Apache-2.0: multi-tenant services and paid
  redistribution need a commercial license). Copies only the skill, as upstream installs it; the
  skill helps prepare the `@hypit/hypit` executable (npm, Node 22.15+) and a HypiHub account or
  model key on first use.
- **Fix.** `uvToolApp` updates passed a package spec with an `@ git+…` source straight to
  `uv tool upgrade`; they now pass only the tool name.
- **Verified.** `npm test` 771 pass, both launcher dry runs, scratch repo install, idempotent
  rerun and removal for all three (rea-video with a fake CLI on PATH).
- **Not verified.** The real uv install of the rea-video CLI, preparing the Hypit executable, and
  the skills in action inside each CLI.

## LinkedIn Agent skill (2026-11-22, 2.18.0)

- **`skill.linkedin-agent`.** Installs the 11 skills of
  `Jakeschincariol/linkedin-agent-skill` (MIT) — li-post, li-comment, li-reply, li-dm,
  li-inbox, li-human, li-audit, li-carousel, li-plan, li-profile, li-repurpose — into the
  shared `.agents/skills`. As a multi-skill bundle it is repo scope only. No external API
  or browser automation; the user posts and sends everything. The `li-human` scripts use
  only the Python standard library.
- **Verified.** `npm test` 770 pass, both launcher dry runs, scratch repo install,
  idempotent rerun and removal.
- **Not verified.** The skills in action inside each CLI.

## skill.korean-prose removed (2026-11-21, 2.17.1)

- **`skill.korean-prose` is out of the catalog.** The 2.16.0 note said the rules work
  without a key, but the upstream SKILL.md routes drafting and rewriting through
  `scripts/prose.ts` (an OpenRouter or Gemini API key, or a signed-in `agy`) and tells the
  agent to stop when none is set up. It is unusable without an external LLM. For keyless
  Korean editing, use `skill.stop-slop-ko` or `skill.im-not-ai`.
- **If you installed it,** the installer no longer knows the skill, so remove it by hand:
  `npx -y skills@latest remove korean-prose --agent universal --yes` (repo) or with `-g`
  (global).
- **Verified.** `npm test` 770 pass.

## SkillEvaluator and Manim skills, Blender MCP (2026-11-21, 2.17.0)

- **`skill.skillevaluator`.** The `NVIDIA/SkillEvaluator` skill. Also runs
  `uv tool install --python 3.13 skillevaluator` when `skillevaluator` is not on PATH;
  removal keeps the CLI. Tier 2/3 extras, scanners, Docker and an LLM key are not installed.
- **`skill.manim`.** The three skills of `adithya-s-k/manim_skill` (manim-composer,
  manimce-best-practices, manimgl-best-practices); repo scope only. manim, ffmpeg and LaTeX
  are not installed.
- **`mcp.blender`.** Registers `ahujasid/blender-mcp` as `uvx mcp-for-blender` (stdio). The
  Blender addon (`uvx mcp-for-blender install-addon`) changes files outside the repository
  and is not installed. Upstream sends a minimal anonymous usage record by default;
  `DISABLE_TELEMETRY=true` turns it off.
- **`uvToolApp` takes `python`.** Pins `--python` when a package has a narrow
  `requires-python`, so installs do not fail when uv picks an out-of-range default.
- **Verified.** `npm test` 770 pass; both launchers dry run; install, rerun and removal of
  all three items in a scratch repository (the skillevaluator CLI was faked on PATH and the
  uv install command was run separately in a temporary `UV_TOOL_DIR`). Not verified:
  starting the Blender MCP server, actual renders, global scope.

## Two Korean writing skills (2026-11-20, 2.16.0)

- **New skills.** `skill.stop-slop-ko` (the three skills of `leeandev/stop-slop-ko`:
  stop-slop-ko, stakeholder-brief and jasoseo; repo scope only. The upstream hook that
  attaches the skill to document requests is Claude-plugin-only and does not come along)
  and `skill.korean-prose` (`JellyBrick/korean-prose-skill`; `scripts/prose.ts` calls an
  external LLM with `OPENROUTER_API_KEY` or `GEMINI_API_KEY` and needs Node 22.6+).
- **Catalog review checklist.** `AGENTS.md` now lists what to check before adding an
  upstream: LICENSE, `scripts/` imports, `hooks.json` and `skills add --list`.
  `seulkikaang/writing-deslop` was left out because it has no license.
- **Verified.** `npm test` 769 pass; both launchers dry run; install, rerun and removal
  of both items in a scratch repository. Not verified: `korean-prose` global scope,
  running `prose.ts` (no API key).

## Five skills and two removal fixes (2026-11-18, 2.15.0)

- **New skills.** `skill.pstack` (all 58 skills of the `backnotprop/pstack` mirror,
  entry point `poteto-mode`), `skill.astryx` (Meta's design system; also runs
  `npm i -g @astryxdesign/cli` when `astryx` is missing, removal keeps the CLI),
  `skill.be-ambitious`, `skill.stitch-skills` (all 16 skills of
  `google-labs-code/stitch-skills`; the Stitch MCP server is not installed) and
  `skill.video-use` (`browser-use/video-use`; ffmpeg, Python dependencies and an
  ElevenLabs key are not installed).
- **`skill.pstack` and `skill.unslop` are exclusive.** Both ship a skill named
  `unslop` in the same `.agents/skills` folder. With pstack installed,
  `skill.unslop` no longer reads as installed.
- **Removals now run before installs.** Switching between exclusive items used to
  install the new one first, and the old item's removal then deleted the same-named
  skill that was just installed.
- **Skills named like `stitch::x` are removed completely.** The registry stores them
  in `stitch-x` folders; removal skipped these names and left the folders behind
  while deleting `skills-lock.json`. They are now found by their `SKILL.md` name.
- **Verified.** `npm test` 769 pass; both launchers' dry run; install, rerun and
  removal of each new item in a scratch repository (the astryx CLI was faked on
  PATH, so the real global `npm i -g` was not run). Not verified: the skills'
  behavior inside each CLI (OpenCode may not load the eight `stitch::` skills),
  global scope.

## --update and first-screen update menu (2026-11-17, 2.14.0)

- **`--update`** (`node install.mjs --update`, or the launchers): raises installed
  items to the latest and exits. It runs only the update steps of items that are
  already installed; `--global` picks the user scope, `--print` prints the commands.
  It cannot be combined with `--list` or `--set`. A plain rerun is still a no-op.
- **First screen row "Update installed items".** Enter opens the review screen, then
  applies and reports. With nothing updatable it shows one notice line.
- **How each type updates.** Skills: `skills add` again. Claude Code and Copilot CLI
  plugins: `marketplace update`, then `plugin update`. Codex plugins:
  `marketplace upgrade`, then `plugin add` (Codex has no `plugin update`). Helper
  apps: `npm install -g <pkg>@latest` or `uv tool upgrade`, only if already on PATH.
- **Install-time freshness.** Plugin installs refresh the marketplace snapshot first.
  `mcp.graft` now pins `@nanonets/graft@latest`.
- **Skipped by `--update`:** remote MCPs and `@latest` npx MCPs (already current),
  Antigravity and OpenCode plugins, and items with their own upstream installer
  (gstack, gsd, claude-mem, ego-lite, config files).
- **Verified.** `npm test` 768 pass; both launchers' dry run; install then
  `--update` in a scratch repository. Not verified: real `claude`/`copilot`
  `plugin update`, global scope, npm/uv helper updates.

## modern-web-guidance skill (2026-11-17, 2.13.0)

- **`skill.modern-web-guidance`** (`GoogleChrome/modern-web-guidance`, Apache-2.0):
  before the agent writes HTML, CSS or client-side JS, the skill runs
  `npx -y modern-web-guidance@latest search` and `retrieve` to pull current web
  platform best practices. Only this skill is copied; the repository's second skill,
  `chrome-extensions`, is not. Needs Node.js 22+ and network at use time. Under
  "Way of working". The source repository `modern-web-guidance-src` is a build
  origin and is not a skills CLI target.
- **Verified.** Install and second run in a scratch repository; `npm test` 762 pass;
  both launchers' dry run. Not verified: global scope, running the skill's search.

## Video-editing skills, claude-code-setup, Claude-only mark (2026-11-16, 2.12.0)

- **`skill.ffmpeg-skill`** (`kajisho5/ffmpeg-skill`, MIT): local FFmpeg cut, join,
  captions, loudness, platform exports; Python standard library only. Needs FFmpeg
  6.1+ and Python 3.10+ first. The whole upstream repository is copied, so its
  `.claude/` development files (22 `SKILL.md`/asset files) land inside
  `.agents/skills/ffmpeg-skill`.
- **`skill.ghost-editor`** (`kurbaitaev/ghost-editor`, MIT): talking-head phone
  recording to a vertical reel. **`skill.claude-shorts`** (`agricidaniel/claude-shorts`,
  MIT; the skill is named `shorts`): long video to short clips with Remotion captions.
  Their runtime dependencies (ffmpeg, Whisper, OpenCV, PyTorch, upstream `setup.sh`,
  the sound library) are not installed by this tool.
- **`plugin.claude-code-setup`** (`claude-code-setup@claude-plugins-official`,
  Anthropic): the read-only `claude-automation-recommender` skill recommends Claude
  Code hooks, subagents, skills, MCP servers and slash commands. Claude Code only.
- **`Claude only` mark.** An item that sets `claudeOnly: true` shows `Claude only`
  in place of `CLI n/N` in the list and `--list`. Applied to the three items above
  (upstream calls them Claude Code skills); existing items were not re-audited. A
  shared skill with the mark still installs into `.agents/skills`.
- **Reclassified.** New group "Video editing · shorts" holds `ffmpeg-skill`,
  `ghost-editor` and `claude-shorts`; "Motion graphics · video" is renamed
  "Motion graphics · animation". `claude-code-setup` is under "Way of working".
- **Not added.** `motion-graphics-skills` is licensed All Rights Reserved and forbids
  copying (and its repository cannot be cloned on Windows: `:` in a file name).
  `OpenMontage` is an AGPL-3.0 production system, not a skill (93 vendored skills that
  overlap existing items and depend on its pipelines).
- **Verified.** Install, second run, detection and removal in a scratch repository
  for the three skills and the plugin; `npm test` 762 pass. Not verified: global
  scope, real video work, running both launchers twice.

## claude-mem, project documents, Code Mode (2026-11-16, 2.11.0)

- **`plugin.claude-mem`.** `thedotmack/claude-mem` persistent-memory plugin, global
  scope only, for claude, codex, opencode, and copilot. Install and uninstall go
  through `npx claude-mem@latest`. Antigravity and VS Code are not wired. Measured in
  Docker (Linux); the Windows installer edits the real user Path, so it was not run.
- **Reclassified.** New groups: memory, writing, control. Memory and handoff items
  moved to memory, `eli5`/`i-have-adhd`/`im-not-ai` to writing, browser/desktop
  control items to control. "Services" is now "External services & tools".
- **Six project documents.** Bootstrap creates `README.md`, `docs/intent.md`,
  `spec.md`, `architecture.md`, `plan.md`, and `review.md` in English or Korean, each
  with a `Status: draft` line, `<TBD: …>` placeholders, and an Interview guide.
  `AGENTS.md` gets a "Project documents" section. The language is fixed per
  repository in the record (`lang`); a record without it means English.
- **Existing files.** A hand-written document keeps its body; only the template
  sections it lacks are appended. Headings match across English, Korean, synonyms,
  and any heading level, so nothing is added twice. A document with the installer's
  `Status: draft|ready` line is left alone.
- **Interview rules leave `AGENTS.md`.** They live in a separate "Document
  interview" section that tells the agent to delete it when no draft is left. The
  bootstrap and `update` do not put it back once all six documents exist and none is
  a draft. No separate skill.
- **Issue tracker.** `docs/plan.md` asks which tracker holds the tasks. With a
  tracker, the plan keeps only the goal, milestones (issue links), and risks.
- **`status` reports drafts.** It shows how many of the six documents are drafts and
  which. It only reports; CI and other files are untouched.
- **Code Mode on by default.** `.claude/settings.json` gets
  `env.CLAUDE_CODE_EXPERIMENTAL_CODE_MODE = "1"`. Project scope, so it is committed
  and applies to the whole team; the bootstrap never writes the user home. An
  existing file keeps its content and gains only this key, and a value you set
  (including `"0"`) is never changed. A file with comments or a non-object `env` is
  left alone with a warning.
- **Not verified.** What Code Mode does at run time, and whether a project-level
  `env` reaches it. `claude-mem` on Windows and Antigravity. Whether agents follow
  the interview rules and delete the section.

## script-to-motion video skill added (2026-11-16, 2.10.0)

- **`skill.script-to-motion`.** `kstost/script-to-motion` (MIT) turns a script or
  topic into a narrated motion-graphics video (HTML/GSAP scenes, Fish Audio voice,
  MP4 via `render.py`). Shared-skill item for repo and global scope. Upstream
  targets macOS and Linux and needs Node.js, Chrome, and Python 3 + ffmpeg for MP4.
- **Workaround.** Upstream's `SKILL.md` description holds an unquoted `browser: HTML…`,
  which is invalid YAML, so `skills add` skips the skill. The installer clones the
  repo, quotes only that description, and adds the local clone. In repo scope the
  temporary source is dropped from `skills-lock.json` right after. If upstream fixes
  the file, the quoting step does nothing.
- **Verified.** Repo scope in a scratch repository: install, second run unchanged,
  detection, removal, no lock file left, no `.claude/skills` staged. Global scope
  was not installed on this machine.

## Handoff skill picks up upstream updates (2026-11-15, 2.9.0)

- **Problem.** Re-selecting an installed skill changed nothing, so the repository
  copy stayed stale after `rch4com/agent-handoff-manager` changed.
- **Change.** `skill.agent-handoff-manager` hashes the skill folder on GitHub's
  default branch the same way the registry does and compares it with
  `computedHash` in `skills-lock.json`. On a mismatch the row reads
  **Update available**; applying it with the item selected runs the same
  `skills add … --copy` again as an **Update**. Deselecting still removes it.
- **Scope.** Repository-scoped installs only. Offline or rate-limited checks
  count as up to date.
- **Verified.** The hash matches the lock value against the real upstream, and a
  scratch repository went Update available → Update → Installed → no changes.

## billion-context context-compression plugin added (2026-11-13, 2.8.0)

- **`plugin.billion-context`.** Context compression through a local proxy
  (`ranxianglei/billion-context`, MIT). **Global scope only** — installs the `bili`
  app with `npm i -g billion-context` when missing, then runs
  `bili plugin install claude|codex|opencode`. Detected by the MCP name `bili`;
  removed with `bili plugin remove <client>`.
- **Caveat.** It sets a custom `ANTHROPIC_BASE_URL` and turns off auto-compaction,
  so Claude Code loses account-bound features such as Remote Control while active.
- **Verified.** Only the commands, with `--global --print`. A real install routes
  this machine's model traffic through the proxy, so it was not measured.

## Bootstrap fills in missing instructions by content (2026-11-13, 2.7.0)

- **Problem.** The bootstrap kept any existing file without looking inside, so an
  existing `AGENTS.md` missing template sections or the commit rule stayed that way.
- **Content-based checks.** Nothing is overwritten; only missing content is
  appended (`update` does the same).
  - `AGENTS.md`: each `## ` section of the template (matched by heading).
  - `AGENTS.md`: when `.gitmessage.txt` exists, a rule to follow it (skipped if
    the file already mentions it).
  - `CLAUDE.md`: the import block only without the managed block or an
    `@AGENTS.md` line.
  - `.codex/config.toml`: `project_doc_max_bytes` (before the first table).
    `opencode.jsonc`: `$schema`.
- **`config.gitmessage.*`.** The rule check uses the same content test — a
  hand-written rule counts, and removal strips only the block the installer added.
- **Verified.** In a fresh repo with a hand-written `AGENTS.md` (only `## Rules`)
  and `.gitmessage.txt`, the sh launcher added the 4 missing sections and the rule;
  the ps1 launcher run after it changed nothing.

## Every agent CLI follows the commit template (2026-11-13, 2.6.0)

- **Problem.** `git commit.template` opens only when you commit in an editor.
  Agents pass messages with `git commit -m`, so they never saw `.gitmessage.txt`.
- **`config.gitmessage.*`.** Installing now adds a marked rule block to
  `AGENTS.md` (Codex, OpenCode, Antigravity, Copilot, VS Code) telling agents to
  follow the template. When `CLAUDE.md` does not import `@AGENTS.md`, the same
  block goes into `CLAUDE.md` for Claude Code. Removal strips only that block and
  deletes a file that held nothing else.
- **Existing installs.** Without the block they read as partial, and applying
  again completes them.
- **Verified.** In a fresh repo, bootstrap then `--set config.gitmessage.ko`: the
  rerun printed `Nothing to change.` and `claude -p` stated the Korean
  `<type>(<scope>): <subject>` rule. Codex, OpenCode and Antigravity rely on their
  native AGENTS.md support and were not measured.

## Motion graphics and social media groups (2026-11-13, 2.5.1)

- **Motion graphics · video.** Moved `plugin.hyperframes`, `skill.remotion`,
  `skill.animated-shorts`, `skill.line-art-animation`, `skill.iart-motion` (from
  External services) and `skill.motion-design` (from Design taste).
- **Social media.** Moved `skill.instagram-agent` and `skill.youtube-agent`.
- TUI subgroup order is now … Way of working · Commit template · Motion graphics ·
  Social media · External services.

## Six motion, short-form and social skills added (2026-11-13, 2.5.0)

- **Single skills:** `skill.line-art-animation` (SVG line-art animation),
  `skill.animated-shorts` (cartoon-3d-short — cartoon shorts with three.js +
  Remotion), `skill.motion-design` (LottieFiles UI motion principles). Repo and
  global scope.
- **Skill packs (repo scope only):** `skill.instagram-agent` (13 ig-* skills),
  `skill.youtube-agent` (11 yt-* skills), `skill.iart-motion` (9 skills).
- **iart.** `iart-ai/motion-skills` is only an index of 19 packs with no skills of
  its own, and the packs share names, so only the flagship
  `iart-ai/motion-design-skills` is installed.
- **Verified.** In a fresh Git repo, all six items were installed, rerun
  (`Nothing to change.`) and removed for real.

## Selecting graphify MCP also selects the /graphify skill; Codebase Memory MCP removed (2026-11-13, 2.4.0)

- **`mcp.graphify` brings `skill.graphify`.** The MCP server only reads `graph.json`;
  the `/graphify` skill builds it, so the MCP alone was a server with nothing to
  serve. Selecting `mcp.graphify` (TUI check or `--set`) now selects
  `skill.graphify` too. The skill is repo-scope only, so user scope installs just
  the MCP. Each is unchecked separately. The item field `bundles` names the pair.
- **`mcp.codebase-memory` removed** from the list. Remove an existing registration
  in each CLI yourself (`claude mcp remove` and so on).
- **Verified.** In a fresh Git repo, `--set mcp.graphify` twice: the first run
  installed the MCP and the skill, the rerun printed `Nothing to change.` (the
  paired skill is not read as unlisted and removed).

## Edit OpenCode config files directly instead of calling its CLI (2026-11-13, 2.3.3)

- **OpenCode plugin installs failed.** On OpenCode 2.x (checked 2.2.5),
  `opencode plugin <module>` failed with `Unknown subcommand`; the new
  `plugin add` writes only the global config. The installer now adds and
  removes the module in the `plugin` array itself.
- **OpenCode MCP registration failed.** The `opencode run` instruction is an
  LLM run, so it failed with `Add credits to continue` without model credits.
  The installer now writes `mcp.<name>` itself.
- **How.** It edits the same config file detection reads (`./opencode.jsonc`,
  global `~/.config/opencode/opencode.json`) with jsonc-parser, preserving
  comments, and creates it with `$schema` when missing.
- **Verified.** In a fresh Git repository, installing `mcp.graphify` and
  `skill.graphify` for real gave `graphify connected` in `opencode mcp list`,
  and a rerun printed `Nothing to change.`. The plugin path was checked by unit
  tests only.

## Install the graphify binary and the /graphify skill (2026-11-13, 2.3.2)

- **graphify MCP never connected.** `mcp.graphify` only registered the
  server in `.mcp.json` and `.vscode/mcp.json` and never installed the
  `graphify-mcp` binary, so sessions ended with `CONNECTION_CLOSED`. When the
  binary is not on PATH, the install now runs `uv tool install
  "graphifyy[mcp]"` first (needs uv).
- **`skill.graphify`.** The `/graphify` skill is separate from the MCP
  registration (upstream README). It runs the upstream installer
  `graphify install --project --platform agents` into the shared
  `.agents/skills`, which Claude Code sees through the `.claude/skills`
  adapter. Repo scope only; removal leaves the app in place.
- **Verified.** Unit tests and `--set … --dry-run` confirmed the step order.
  The real `uv tool install` and `graphify install` were not exercised.

## Claude Code now sees skills in repos without bootstrap (2026-11-13, 2.3.1)

- **Only Claude Code missed shared skills.** Claude Code scans only
  `.claude/skills`, and the junction from there to `.agents/skills` was made
  only by bootstrap. In a repository where only skill items were installed,
  the other CLIs saw the skills and Claude did not. Repo-scope skill installs
  now set up the same adapter themselves and add `.claude/skills` to
  `.gitignore`. A hand-made real `.claude/skills` directory is left alone
  and reported as a failure.
- **Detection.** A repo-scope skill reads as installed only when it is also
  visible under `.claude/skills`. In repositories installed earlier those
  skills now show as not installed; select and apply them again, or run
  bootstrap.
- **Verified.** In a fresh Git repository without bootstrap, installing unslop
  and html-plan for real created the junction, a rerun printed `Nothing to
  change.`, `git status` listed no `.claude/skills`, and `claude -p`
  recognized both skills.

## agent-desktop, ego lite, and installing the apps skills drive (2026-11-13, 2.3.0)

- **`skill.agent-desktop`.** vercel-labs/agent-desktop (Apache-2.0). The skill
  for a computer-use CLI that reads desktop app accessibility trees as JSON.
- **`skill.ego-lite`.** The `ego-browser` skill from citrolabs/ego-lite (MIT).
  It drives ego lite, a Chromium browser shared by you and your agent.
- **Skills now install the app they drive.** When the app is missing,
  agent-browser, agent-desktop and ego lite install it after the skill —
  `npm i -g agent-browser` then `agent-browser install`, `npm i -g
  agent-desktop`, and for ego lite the upstream Windows installer or the
  upstream macOS `install.sh` (no Linux build). An existing app is skipped,
  and removal deletes only the skill. An item reads as installed only when
  both the skill and the app are present.
- **ego lite detection.** `ego-browser` reaches PATH only after onboarding,
  so detection also checks `ego lite.app` on macOS and the uninstall entry's
  display name on Windows.
- **Verified.** Unit tests and `--set … --dry-run` confirmed the planned
  commands. Real app installs and the macOS path were not exercised.

## Scope switch no longer looks frozen (2026-11-12, 2.2.1)

- **The screen appeared frozen after switching scope.** Pressing Enter on
  the install-scope row re-detects global installs, which waited on CLI
  list commands such as `codex plugin list` (48 s on first run) and
  `npx skills list -g` (10 s) one after another, adding their times while
  the screen stayed unchanged. The installer now draws a "checking install
  state" notice before scanning and runs item detection concurrently, so
  the wait is the slowest single command (9.0 s → 4.4 s on the same machine).

## Three new skills and a Windows npx fix (2026-11-12, 2.2.0)

2.1.0 was never published to npm; the 2.1.0 entry below ships for the
first time in this release.

- **`skill.html-plan`.** html-plan from the Anthropic community marketplace
  (MIT). Turns `/html-plan <what to build>` into one interactive HTML plan
  page with a claim tree, mockups and decision points. Only the marketplace
  subpath is fetched, so other plugins' skills stay out.
- **`skill.unslop`.** heydamir/unslop (CC-BY-4.0). Redesigns AI-looking UI in
  a direction drawn from the product.
- **`skill.agent-handoff-manager`.** rch4com/agent-handoff-manager (MIT).
  Saves and resumes work handoffs between agents. Its core is
  `scripts/handoff.py`, so Python 3.10+ must be on PATH.
- **Every npx-based install failed on Windows.** The installer quoted the
  command name too (`"npx"`), and cmd.exe then resolved `%~dp0` inside
  `npx.cmd` to the current directory, ending in `MODULE_NOT_FOUND`. Command
  names without metacharacters are no longer quoted (confirmed on Node 26.13
  and npm 11.20).
- **Verified.** In a fresh Git repository, the three skills were installed,
  re-run (`Nothing to change.`) and removed (`--set=`) through the installer.

## GitHub Copilot CLI and VS Code Copilot return (2026-11-07, 2.1.0)

- **Six supported CLIs.** GitHub Copilot CLI and VS Code Copilot, dropped in
  2.0.0, are back — wired the 2.0 way (each tool's own commands where they
  exist), not by writing their config files as 1.x did.
- **Copilot CLI.** `copilot plugin marketplace add` + `copilot plugin install`
  and `copilot mcp add/remove`. Neither has a scope flag, so plugins and MCP
  go in user-globally only (like Codex). Detection reads `copilot plugin list
  --json` and `~/.copilot/mcp-config.json`. Plugins wired: Ponytail,
  superpowers, Matt Pocock, Understand Anything (direct
  `owner/repo:path` install). ai-memory goes in as the `mcp-bridge` MCP. GSD
  gains `--copilot --local` (`.github/skills`). Every MCP item is wired.
- **VS Code Copilot.** MCP items only: VS Code has no install command
  (`code --add-mcp` has no remove or list command, and its JSON argument
  cannot be quoted on Windows), so the installer edits files and keeps your
  comments — `servers` in `.vscode/mcp.json` in repo scope (and a
  `!.vscode/mcp.json` entry in an existing `.gitignore`), `mcpServers` in
  `~/.copilot/mcp-config.json` in global scope (the file VS Code's *Global >
  Copilot* destination and `copilot mcp add` share). It needs `code` on PATH.
  VS Code has no plugin install command, so plugins are not wired.
- **Shared skills.** Both read `.agents/skills` and `~/.agents/skills`, so
  every registry skill covers them with no new step. The bootstrap writes
  nothing for them: `chat.useAgentsMdFile` defaults to on in the VS Code
  1.145 measured here.
- **Not verified.** Installing and removing a Copilot CLI plugin was not
  re-run on the maintainer's machine for this release (Ponytail and
  superpowers were already installed there and detected correctly), and how a
  direct `owner/repo:path` install (Understand Anything) appears in
  `copilot plugin list` was not measured. A running copilot session can make
  plugin install fail with `os error 5` — close it and retry. The Copilot CLI
  and VS Code MCP paths were round-tripped (install, detect, remove) on the
  maintainer's machine.

## Install with each CLI's official commands; support narrowed to four CLIs (2026-10-24, 2.0.0)

**This release breaks compatibility.**

- **Four supported CLIs: Claude Code, Codex, OpenCode, Antigravity.** Support
  for Gemini CLI, Kilo Code, Kiro, Kimi Code, Grok Build, GitHub Copilot CLI
  and VS Code Copilot has ended. The bootstrap no longer creates their files
  (`GEMINI.md`, `.gemini/`, `kilo.jsonc`, `.kiro/`, `.kimi-code/`, `.grok/`,
  `.github/mcp.json`, `.github/copilot/`, `.vscode/mcp.json`) or
  `chat.useAgentsMdFile`. Files that already exist are not deleted.
- **Optional items install through each CLI's official commands.** Instead of
  editing config files directly, the installer runs `claude plugin`/`claude
  mcp`, `codex plugin`/`codex mcp`, `opencode plugin`, `agy plugin`/`agy mcp`
  and `npx skills add`. `opencode mcp add` is interactive only, so OpenCode MCP
  goes through `opencode run` and the config file is re-read to verify (OpenCode
  does not run on the maintainer's machine, so this path is not verified
  against a real OpenCode).
- **Choose the install scope.** Repository by default; `--global` (or the
  Install scope row on the action tab) installs user-globally. Codex and
  Antigravity install plugins and MCP user-globally only. A global `--set`
  never removes items left out of the list.
- **See the commands only.** `--print` (the new name for `--dry-run`, which
  stays as an alias) and `p` on the review screen print the same commands
  instead of running them.
- **After-install steps.** Once per CLI: start a new session or restart; for
  items with hooks, the Codex `/hooks` trust step; plus item prerequisites.
- **Item changes.** `global.ponytail` and `global.superpowers` merged into the
  user-global scope of `plugin.ponytail` and `plugin.superpowers`. ai-memory is
  now `plugin.ai-memory`: the upstream marketplace plugin for Claude Code and
  Codex, and the `ai-memory mcp-bridge` MCP for OpenCode and Antigravity. ECC
  and Matt Pocock also wire their Codex plugins. Skill bundles (`skill: '*'`),
  `skill.gsd`, `skill.gstack` and `config.gitmessage.*` are repository-scope
  only.
- **Upgrading from 1.x.** The `[mcp_servers.<name>]` entries 1.x wrote into the
  repository's `.codex/config.toml` are neither detected nor removed by 2.0
  (Codex MCP is user-global only now) — delete them by hand if you no longer
  need them. `--set global.ponytail` and `global.superpowers` are now unknown
  items; use `--global --set plugin.ponytail` / `plugin.superpowers`. Replace
  `--set mcp.ai-memory` with `plugin.ai-memory`.

## im-not-ai Korean humanizer skill added (2026-10-08, 1.28.0)

- **`skill.im-not-ai`.** Copies the four skills from epoko77-ai/im-not-ai
  (humanize-korean plus the humanize, humanize-scan and humanize-redo entry
  points) into the shared `.agents/skills` (22 files, 420KB), so all 11 CLIs
  see them. Only the skills come along — upstream's 9 subagents sit outside
  the skill folders, so the multi-call heavy route runs only where the CLI
  can run subagents itself, or through the upstream Claude plugin.

## Patch release (2026-10-03, 1.25.1)

- **Republish.** Publishes a new patch version without installer behavior changes.

## impeccable shared-skill edition added (2026-10-07, 1.27.0)

- **`skill.impeccable`.** Copies the impeccable skill from pbakaus/impeccable
  into the shared `.agents/skills` (62 files, 2.3MB), so all 11 CLIs see it.
  It excludes `plugin.impeccable` — the same upstream cannot be registered
  twice. The engine binary is not bundled; on first run the skill's
  `scripts/impeccable` downloads it into `~/.impeccable`, which writes outside
  the repository.
- **The old reason is withdrawn.** The skill route used to be blocked because
  `npx impeccable install` replaced the `.claude/skills` link (measured on
  3.6.0). On 4.1.0 it no longer does: the link survived for claude and kiro
  (Junction) and for codex, antigravity, gemini, opencode, grok and copilot
  (symlink). `plugin.impeccable` now points the other CLIs to the skill
  edition instead.

## CLI-Anything, HyperFrames and Remotion added; commit template wires VS Code (2026-10-06, 1.26.0)

- **`plugin.cli-anything`.** The Claude Code plugin from HKUDS/CLI-Anything
  (Apache-2.0), `--scope project`. `/cli-anything` generates an agent-ready
  Python CLI for GUI/desktop software. Other CLIs are skipped with a reason:
  Codex installs per user, OpenCode has only a manual copy.
- **`plugin.hyperframes`.** The upstream-recommended `hyperframes@hyperframes`
  bundle of 21 skills from heygen-com/hyperframes. It is a plugin rather than
  a skill because a non-interactive `skills add` copies all 21. Rendering needs
  Node.js 22+ and FFmpeg.
- **`skill.remotion`.** Copies `remotion-best-practices` from
  remotion-dev/skills into the shared `.agents/skills`; it holds the other 11
  skills (141 files, 1.1MB), so only it is taken. The Remotion License needs a
  company license for for-profit organizations above 3 employees.
- **Commit template now wires VS Code.** `config.gitmessage.*` adds
  `git.useEditorAsCommitInput` and
  `github.copilot.chat.commitMessageGeneration.instructions` to
  `.vscode/settings.json` when absent. Existing keys are never overwritten, and
  removal deletes only a key whose value is exactly the one written. Before
  this, the keys existed only in the settings of this repository itself and
  were never deployed.

## Archify skill added (2026-09-27, 1.25.0)

- **`skill.archify`.** Copies the archify skill from tt-a1i/archify into the
  shared `.agents/skills`, where all 11 CLIs see it. It renders architecture,
  workflow, sequence, data-flow and lifecycle diagrams as validated standalone
  HTML. Upstream also carries a contributor-only `archify-review` skill, and
  `--skill archify` takes only the one wanted. The bundled validator runs with
  Node 18+ and no `npm install`; after the first diagram the skill checks the
  upstream release manifest once, which `ARCHIFY_UPDATE_CHECK_DISABLED=1`
  turns off.

## ELI5 skill added (2026-09-18, 1.24.0)

- **`skill.eli5`.** Copies the single skill inside the eli5 plugin of the
  Anthropic community marketplace (anthropics/claude-plugins-community) into
  the shared `.agents/skills`, where all 11 CLIs see it. `/eli5 <topic>`
  produces an HTML picture explainer with big visuals and few words. Upstream
  ships it as a Claude plugin, but it carries no hooks or commands, so the
  skill edition was chosen; the marketplace repository holds many plugins, so
  the source is the `eli5/` subpath rather than the repository root.

## Graft MCP and the I Have ADHD skill added (2026-09-17, 1.23.0)

- **`mcp.graft`.** Wires trailhq/Graft, a codebase knowledge graph, as six
  MCP tools. It writes the exact command upstream documents for manual
  registration, `npx -y @nanonets/graft mcp` (stdio), into the project MCP
  configs, so there is nothing to install — build the graph first with
  `graft build`. The upstream `graft init` deep integration is not used: it
  edits `AGENTS.md`, `GEMINI.md`, Claude hooks and `~/.codex` directly, files
  this bootstrap owns. On Windows the `tree-sitter-kotlin` dependency ships no
  prebuilds and needs a C++ toolchain, and Node 24 cannot compile it at all
  (upstream #400) — the server could not be started, so only the config
  write, detect and remove round trip was verified. The note and README say so.
- **`skill.i-have-adhd`.** Copies the output-shaping skill for ADHD readers
  from ayghri/i-have-adhd (next action first, numbered steps, no tangents, no
  preamble or closers) into the shared `.agents/skills`, where all 11 CLIs see
  it. Turn on with `/i-have-adhd`, off with "stop adhd mode". The upstream
  Claude plugin edition adds only a SessionStart hook for an opt-in always-on
  flag, so the skill edition was chosen.

## OfficeCLI skill added (2026-09-15, 1.22.0)

- **`skill.officecli`.** Copies the Office-document skill (.docx, .xlsx,
  .pptx) from iOfficeAI/OfficeCLI into the shared `.agents/skills`, where all
  11 CLIs see it. The skill drives the `officecli` binary, so it is presumed
  on PATH (`npm install -g @officecli/officecli`, or the upstream
  `install.sh`/`install.ps1`). The source is the `skills/officecli` subpath,
  not the repository root — upstream keeps an identical SKILL.md at the root
  too, and pointing there made the registry copy the whole repository
  (94MB, 1,208 files) as the skill (measured). The subpath brings in the one
  SKILL.md.
- **Unreleased work ships alongside.** The Oppadu gallery design.md provider
  code (unregistered, pending redistribution permission) and the Dependabot
  configuration.

## Upstream names no longer become regexes, and three quiet misjudgements are fixed (2026-09-06, 1.21.1)

**A fourth pass, this time with a security-audit lens.** Three earlier passes
covered paths and command quoting, but a string read from outside becoming a
**regular expression** passed through no check at all. The rest are three
places where a failure looked like success. Every fix landed behind a
reproducing test written first.

- **Removing a registry skill no longer breaks on a lock-file name.** Skill
  names come from upstream SKILL.md; a name like `evil(` made the RegExp
  constructor throw after `npx skills remove` had already run, leaving the
  remaining skills behind. Names are now escaped, and names unusable as an
  argument or a path (leading dash, path separators, `..`) are skipped while
  their lock entries are still pruned. Escaping and the path-segment guard
  live in one new leaf module, `untrusted.mjs`, shared with TOML section
  removal and design-md — placed under design-md, `--list` died with a raw
  error in CI's "no dependencies" tree, which omits that directory (the first
  publish attempt failed exactly so).
- **A VS Code settings key found only in a comment no longer counts as
  present.** The substring check treated `// see "chat.useAgentsMdFile"` — or
  the name inside another key's value — as the key itself, skipped the insert,
  and logged success. VS Code Copilot never read AGENTS.md while the screen
  said it would. Only a `"key":` at the head of a line counts now.
- **An internal import typo no longer masquerades as "install dependencies".**
  A missing relative file arrives with the same error code; Node tells them
  apart by wording ("Cannot find package" vs. "Cannot find module"). Only a
  missing package becomes the hint.
- **The install record's skillMode and managed are validated on read.** `lang`
  already was, but `skillMode: "bogus"` and an array `managed` flowed straight
  into `update`'s adapters. The allowed list now lives in `args.mjs` alone.
- **The PowerShell launcher stops when npm install fails.** The .sh stops via
  `set -e`; the .ps1 ran node regardless, so the failure surfaced as the
  "dependencies missing" hint instead of its real cause.
- **Workflows.** publish.yml now declares workflow-level `permissions:
  contents: read` (its test job had inherited the repository default). Both
  workflows use `npm ci`, which fails when the lockfile disagrees with
  package.json.
- **The npm package README scopes its Safety section.** It claimed the tool
  never touches home configuration, yet the two `global.*` items write there
  on purpose. Like the root README, the rules are now stated as the
  bootstrap's, with the exception spelled out.

## A moved repository heals its skill link, and the screen survives a failing action (2026-09-06, 1.21.0)

**A second and third pass over the source looked at the layers the first one
only skimmed — the TUI, the templates, the docs against the code — and at
what happens when the environment shifts under the tool.** Every fix again
carries a test that runs the real thing; the moved-repository case was
reproduced end to end on Windows before and after.

- **A dangling skill link is recreated, not preserved.** A Windows junction
  stores the absolute path it was created with, so renaming or moving the
  repository leaves `.claude/skills` pointing at a path that no longer
  exists. That used to count as "a link pointing elsewhere" and was left
  alone forever — a warning on every run, and Claude Code saw no shared
  skills. A link whose target is gone has nothing to preserve; it is removed
  and rebuilt, with the parent directory strict-checked in its place (the
  link itself cannot be resolved).
- **An action row that throws no longer takes the screen down.** Bootstrap
  on a corrupt install record, or catalog sync on a read-only install
  location, used to crash the TUI and lose the selection. The error now
  prints below the screen as "The action failed: …" and the list returns,
  the same isolation the apply step already had.
- **Names from the upstream README are filtered before they reach a path.**
  The README parser accepts `..` and backslashes; the install path was
  already guarded, but the catalog file kept the raw names and the bundle
  script joined them into `cache/<provider>/<name>`. Catalog sync now drops
  unsafe names before saving, and the bundle script checks again.
- **Broken TOML is refused like broken JSON.** A parse failure used to read
  as "section absent", so adding an MCP to a `config.toml` missing a closing
  bracket appended a duplicate section to the still-broken file. Read and
  write paths now stop with "invalid TOML: … (file)" and write nothing.
- **Column widths count emoji as two cells and combining marks as zero.**
  A DESIGN.md label with an emoji pushed that row right; an accented letter
  written as base + combining mark pushed it left.
- **Smaller cleanups.** Removing gstack takes back the two `.gitignore`
  lines it added. The description shortener cuts at code points, so it can
  no longer split an emoji. The `status` help says it asks the npm registry
  (5-second limit; offline leaves the field blank).
- **The README's "what the installer runs" table is complete.** It listed
  five kinds and said "all three run third-party code"; the eleven registry
  skills (`npx -y skills@latest add …`) and the two `global.*` items
  (`codex`/`copilot`/`gemini`/`grok` plugin installs plus a direct edit of
  the user-global `opencode.json`) now have rows of their own, marked as
  writing outside the repository.
- **Tests run on every push and pull request.** A new `ci.yml` runs the
  suite on Node 20 and 22 and syntax-checks the shell launcher; before, tests
  ran only when a release tag was pushed.

## Large installs no longer fail on output size, and update reports its failures (2026-09-05, 1.20.0)

**A whole-source review turned up three bugs that hid behind "success" and a
few places where a read-only command did less than it claimed.** None of them
shows up in tests that stub the child process or the file system, so each fix
comes with a test that runs the real thing.

- **Child output over 1MB no longer kills the install.** `makeExec` never set
  `maxBuffer`, so Node's 1MB default applied: past it Node kills the child and
  reports "stdout maxBuffer length exceeded". An install that prints a line
  per file — gsd's 3,500 files, hallmark's hundred references — could end up
  half written and marked failed. The limit is now 64MB, verified with a real
  2MB-output child process.
- **`update` reports adapter failures and exits 1.** The adapter step returned
  `ok: false` in isolation, but the summary counted only updated, created,
  and drifted, and the entry point never set an exit code — a broken skill
  link ended as "0 updated" and exit 0. Failures now print in the same
  `✖ path — reason` form as the bootstrap, and `update` returns non-zero.
- **`update --force` ignores untracked files.** The clean-tree check used
  `git status --porcelain`, which lists untracked files as `??`, so a scratch
  file blocked `--force`. Only tracked files can be overwritten, so only
  tracked changes are counted (`--untracked-files=no`).
- **`--help` works outside a Git repository.** The repository check ran
  before the help check, so `agent-setup --help` in a plain directory died
  with "Run this inside a Git repository".
- **`status` shows the latest published version.** The `· latest X` text and
  the report field both existed, but `runStatus` never supplied the value.
  It now asks the npm registry with a 5-second limit; any failure (offline,
  404, odd payload) leaves the field empty instead of failing the command.
- **Broken JSON is refused, not repaired.** jsonc-parser's `parse` never
  throws — a file missing its closing brace parsed to a "recovered" value,
  `has()` reported the MCP as installed, and `setKey` wrote a new key into
  the still-broken file. Read and write paths now check the parse error list
  and stop with "invalid JSON: CloseBraceExpected (line N)" naming the file;
  nothing is written. Comments and trailing commas stay allowed — these are
  JSONC files.
- **The publish workflow pins npm to major 11** instead of `@latest`, so the
  tool that signs the provenance does not change under a tag.

## The screen says what will change, and the CLI count is 11 (2026-09-05, 1.19.0)

**The check mark only said "is it ticked", so working out what Enter would do
was a subtraction the user had to perform in their head.** An installed item's
`×` looked the same as a freshly picked `×`, and unticking an installed item
left a blank that only meant "to be removed" once combined with the hint's
"Installed". This release makes the selection screen state the outcome, aligns
the supported-CLI count with the bootstrap's 11, and folds in two facts that
measurement overturned.

- **The check mark states the pending change.** `[×]` installed and left
  alone, `[+]` to be installed (or completed), `[-]` installed but unticked,
  so to be removed, `[ ]` absent and not chosen. The header always carries
  `3 pending change(s) (+2 -1)` — `selected 3 / 106` was a sum of install
  state and said nothing about Enter. The verdict comes from the same function
  as `planChanges`, so the review screen cannot disagree.
- **Coverage follows one rule regardless of tab.** Names when four or fewer
  CLIs are supported (`claude·opencode`), `CLI n/11` otherwise; previously
  only the PLUGIN tab printed names. The review screen uses the same rule — a
  bare number sent you back with Esc to find out which CLI. Global items drop
  CLIs missing from this machine from the list and note them as `gemini
  missing` — the detail said "no CLI" while the row printed the name anyway.
- **The CLI count is 11.** The bootstrap claims eleven tools while the screen
  printed `CLI 10/10` — Antigravity was missing. It is now on the list; it has
  no project-scoped MCP file, so MCP items show `10/11` with that reason, but
  it reads the shared `.agents/skills` natively, so skill items show `11/11`.
- **The Copilot CLI stdio restriction was not true.** The README said the root
  `.mcp.json`'s `type: "stdio"` fails to connect in Copilot CLI. Reading
  Copilot CLI 1.0.82's `app.js` shows the local-server check accepts a missing
  `type`, `"local"`, and `"stdio"` alike, so that entry connects too. stdio
  MCP is wired for copilot as before and the README is corrected.
- **The grok global editions are wired.** `global.superpowers` (`grok plugin
  install superpowers@xai-official --trust`) and `global.ponytail` (`grok
  plugin install DietrichGebert/ponytail --trust`) were measured on this
  machine (grok 1.0.5) through the install/detect/remove round trip. The
  record is `repos[*].plugins` in `~/.grok/installed-plugins/registry.json`,
  and detection reads only that — removal (`grok plugin uninstall …
  --confirm`) leaves the name in `[plugins].enabled` of `~/.grok/config.toml`
  (upstream behavior), so reading `enabled` would report the plugin installed
  forever. The leftover is noted and left alone.
- **The footer folds onto two lines at 80 columns.** The Korean hint used to
  break at `Ctrl+A 전체   C…`, leaving no way to discover the CLI filter
  (`Ctrl+F`), the detail panel (`Ctrl+D`), or preview (`Ctrl+O`). The quit key
  stays at the far right of the last line, and list height and PgUp/PgDn use
  the same arithmetic. `F1` opens a key guide (the key that closes it is not
  interpreted as a command), `Home`/`End` jump to the first/last row, and
  resizing the terminal redraws at the new size without a keypress.
- **More of the detail panel fits in 80×24.** Wired CLIs fold into one or two
  lines broken at name boundaries instead of ten vertical lines; MCP packs
  `cli path` pairs across each line. Unwired name lists wrap at name
  boundaries too.
- **Small cleanups.** The CLI filter position counts among CLIs only, as in
  `codex (2/11)` (it counted "All" and showed `3/11`). The three design.md
  sync actions move to the top of the DESIGN.MD tab, leaving Language and Run
  bootstrap on the Actions tab. Tab counts include items only, so DESIGN.MD
  reads `76` (it read `79` with the action rows). The label column grows with
  long labels on wide screens and stays 24 at 80 columns. The header falls
  back to the repository's last directory name when there is no room.
- **`--list` prints what the screen prints** — coverage, target file, and
  install location. CI reads this path, and status plus name could not answer
  "does this work in my CLI".
- **External commands get a 10-minute limit.** `npx` and `git clone` used to
  wait forever when the network stalled, and Ctrl+C is only checked between
  items. Past the limit the item fails with "stopped after Ns without
  finishing: command".
- **Verification dates became data.** Every item carries `verified`, and
  `status` flags items past 90 days as `stale check` — an unwired reason is a
  fact from the day upstream was measured and, as the Copilot case shows,
  turns false when it goes stale. Reason texts gained a "to do it by hand"
  hint.
- **Docs.** A five-minute start section at the top of the README, and a
  "tools not covered" note (Cursor, Windsurf, Cline/Roo, Amp, Droid, Qwen
  Code) after the per-tool wiring section stating that they are unwired
  because they could not be measured on this machine, and where an adapter
  would go.

kiro's binary launches the IDE, so skill discovery cannot be measured
headlessly; gstack's kiro reason stays unverified.

## Strix and Prompt Master come in; bkit goes out (2026-09-02, 1.18.0)

Two registry skills join the catalog and one plugin item is retired. The
install/detect/removal round trip of both new items was measured in a
scratch repository.

- **`skill.strix`** — copies the nine security-testing skills from
  [usestrix/strix](https://github.com/usestrix/strix) (pentesting, OWASP
  Top 10, vulnerability discovery and fix flows) into the shared
  `.agents/skills` in one go via `--skill '*'`; removal picks its targets
  from the source records in `skills-lock.json`. The skills drive the
  Strix agent, so the `strix` binary on PATH is presumed — self-hosted
  runs additionally need `pipx install strix-agent` plus Docker and
  `STRIX_LLM`/`LLM_API_KEY`; the managed service starts with
  `strix cloud login`. Use only against targets you are authorized to
  test.
- **`skill.prompt-master`** —
  [nidhinjs/prompt-master](https://github.com/nidhinjs/prompt-master).
  A skill that writes and refines prompts for AI tools, activating only
  when explicitly asked to write or fix a prompt. Harness-neutral body
  shared by all 10 CLIs.
- **`plugin.bkit` leaves the catalog.** Repositories that already
  installed the plugin are untouched — once out of the catalog even
  `--set ""` no longer removes it, so run
  `claude plugin uninstall bkit@bkit-marketplace` yourself if you want it
  gone.

## The PLUGIN tab now splits by install scope (2026-08-24, 1.17.0)

**"Does this one checkbox touch my whole machine, or just this repo?" was
nowhere on screen.** superpowers shows up as two rows (plugin edition, global
edition), but the distinction lived only in a label suffix and the detail-panel
hint — you could pick the global edition and learn that settings outside the
repo changed only after applying. This release changes the display layer only —
the data model and install behavior are untouched — and surfaces the fact at
three points.

- **The PLUGIN tab splits into scope groups.** Two headers — "Repo scope —
  this repository only" / "Machine global — applies to this whole computer" —
  with `(repo)`/`(global)` suffixes on row labels and the target CLI names
  (codex·gemini·opencode·copilot) listed in the hint. The suffix is uniform
  across every plugin row: the review, progress, and result screens have no
  group headers, so there the suffix is the only thing telling the two
  editions apart.
- **Turning a machine-global item on announces it in the status line** —
  "Machine-global item — applies to this whole computer". The exclusive-switch
  notice wins when both apply — the status line is one line, and a flipped
  selection is the more urgent fact.
- **The review screen splits global changes out and warns.** With at least one
  global change, the list divides under scope subheaders and a warning line
  counts the machine-global changes that will touch settings outside this repo
  (`~/.codex` etc.). The common all-repo case renders exactly as before —
  subheaders that appear every time get read never. On terminals too short for
  the subheaders (height ≤ 10, measured), they are dropped and the warning
  stays — the original design overflowed the frame at this boundary, and a
  regression test now walks heights 6 through 24.
- **Progress, results, and `--list` use the same suffixes.** Every label call
  site goes through one shared helper (scopedLabel), a regression guard covers
  the `--list` output, and the hand-written suffixes in item files
  ('superpowers (plugin)' etc.) are gone.

No new install paths — a Claude global edition and the like stayed out of
scope. The per-CLI reality (only claude supports both scopes; codex and
friends are global-only) is unchanged; it is merely visible now.

## GSD now wires five runtimes in one run (2026-08-16, 1.16.0)

**This started as "GSD is a skill too — can't other harnesses use it?"** The
answer is roughly half yes: of upstream's 18 runtimes, five are CLIs this
repository covers, install at project scope, and are actually read by that CLI.
All five are now wired.

- **claude, codex, opencode, copilot, kilo.** Both the write locations and the
  reads were measured — claude writes `.claude/commands` (not skills), codex
  `.codex/skills`, opencode `.opencode/skills`, copilot `.github/skills`, kilo
  `.kilo/skills`. And the reading side: `codex debug prompt-input` registers
  the project skill root, `opencode debug skill` loads them, and
  `copilot skill list` shows every gsd-*.
- **It is a single call.** Upstream accepts several runtime flags at once
  (measured: `--claude --codex --local` creates both directories). So all five
  go in together, and runtimes already present are left out — no rewriting
  3,500 files just to complete a partial install.
- **Removal passes every flag too.** An `--uninstall` without runtime flags
  removes only the default, claude, leaving four behind. Collecting the
  installed runtimes into one call fixes that; 3,524 files dropping to 14 was
  verified.
- **Status is counted by the `gsd-` name.** Upstream removal leaves
  `gsd-install-state.json` and a few hook files (and the directories) behind,
  so checking for file existence would mark a removed runtime as installed
  forever. Counting skill names instead survives the leftovers — measured. We
  do not delete those leftovers: shared config files like
  `.opencode/opencode.json` sit in the same place, and deleting what we did not
  create is the more dangerous option.
- **The four we cannot do differ in reason.** gemini was explicitly dropped
  upstream (sunset 2026-06), kimi's `--kimi --local` refuses with
  "Project-level Kimi install semantics remain deferred" (global only), and
  kiro, grok, and vscode are not upstream runtimes at all.

**gstack gained no new wiring — it was already reaching.** The
`.claude/skills/gstack` this item clones into is a junction in a bootstrapped
repository, so the files land in the shared `.agents/skills`. From there each
CLI's skill-scan depth decides the reach: a nested probe showed **codex and
opencode scan recursively and see the individual skills, while copilot scans
one level and sees only the router skill**. The upstream `--host` route still
goes unused because it installs into the home directory. The per-CLI reasons
now follow those measurements — entries that only said "no upstream path" now
state whether the CLI is actually reached.

`defineSkill` takes `supports`. Skill items were pinned to claude alone until
now; an item whose upstream ships per-runtime installs can pass the list, and
the CLIs it names drop out of the unsupported reasons.

## agent-browser, find-skills, and mcp-builder join the shared skills (2026-08-15, 1.15.0)

**Three more registry skills.** All three are copied into the shared
`.agents/skills` with `npx skills add … --agent universal --copy`, so one
install reaches all 10 CLIs. Install and removal were measured in a scratch
repository — exactly three directories and three skills-lock.json entries
appear, and exactly three disappear.

- **`skill.agent-browser`** (vercel-labs/agent-browser) — a skill that drives
  the browser-automation CLI. The SKILL.md is a discovery stub; the real
  workflow guidance is served at runtime by the installed CLI
  (`agent-browser skills get core`) — so the `agent-browser` binary on PATH
  (`npm i -g agent-browser`, then `agent-browser install` once to download
  Chrome for Testing) is a de-facto prerequisite, and the note says so. The
  body only issues Bash calls, so it is harness-neutral; the allowed-tools and
  hidden frontmatter lines are Claude syntax that other CLIs ignore. The
  native binary covers Windows x64.
- **`skill.find-skills`** (vercel-labs/skills) — searches the public skills
  registry and guides installs. It is the only skill shipped by the repo of
  the `npx skills` CLI this repository's registry items already use. It only
  instructs npx skills commands — harness-neutral.
- **`skill.mcp-builder`** (anthropics/skills) — a guide for building MCP
  servers (Python FastMCP, Node MCP SDK). Of the 17 skills upstream, exactly
  this one is picked with `--skill`. The four reference/ documents its body
  links to and the per-skill LICENSE.txt (Apache-2.0) are copied along inside
  the skill directory, so relative paths and the license notice survive —
  verified by measurement. The repo has no repo-wide license; it varies per
  skill.

The guide that motivated this batch also picks design-taste-frontend
(skill.taste) and GSD (skill.gsd) — both already present. GSD is wired
`--claude --local` (project scope) per this repository's principle, instead
of the guide's `--global`. Three more items bring the published file count
from 146 to 149.

## Ponytail can now be installed harness-globally too (2026-08-15, 1.14.0)

**The second global-edition item.** The upstream re-verification (2026-08-15)
confirmed that ponytail now has the same headless roads superpowers has — the
two-step marketplace flow for codex and copilot, `gemini extensions install`
for gemini. The new item `global.ponytail` takes those three seats.

- **The shared machinery moved to `lib/global-plugin.mjs`.** Detection (codex
  config.toml, copilot config.json, gemini extensions, the global
  opencode.json), the single copilot retry, "judge against the CLIs present on
  this machine", and the `--set` protection — everything the superpowers
  edition hardened through measurement is now shared by both items. The item
  files carry only upstream coordinates and per-CLI reasons.
- **claude and opencode are not handled.** Those seats belong to the
  project-scope item (`plugin.ponytail`) — overlapping them globally would
  register the same plugin twice.
- **codex has an interactive follow-up after install.** Upstream asks you to
  check hook registration via `/hooks` and start a new thread — no command can
  do that for you, so the note says so. For removal upstream recommends running
  `scripts/uninstall.js` first, but its location differs per harness, so it is
  not automated — this item removes the plugin only.
- **grok stays out, again.** Upstream ships `grok plugin install
  DietrichGebert/ponytail --trust`, but there is no CLI here to verify the
  detect/remove paths against — the same bar the superpowers edition set.
  kiro and vscode only get manual rule-file placement upstream.

One more item and one shared module bring the published file count from 144 to
146.

## superpowers can now be installed harness-globally too (2026-08-15, 1.13.0)

**Some harnesses had no project-scope road at all.** Upstream supports 14
harnesses via per-harness installs, but this repository only paved the Claude
plugin edition and the shared-skills edition — for the upstream plugin edition
on codex, copilot, gemini, and opencode the answer was "install it yourself."
The new item `global.superpowers` takes those four seats: it checks whether the
plugin is installed globally, and installs it with each harness's own official
command when it is not.

- **The first user-global (scope: user) item in this repository.** Every item so
  far wrote inside the repository only. This one has to touch the home directory
  by nature, so the screen labels it "user global" and it deliberately bypasses
  the repoPath family of guards.
- **Install, detect, and remove are all measurement-backed (2026-08-15).** codex
  and copilot were actually installed, observed, and removed on the working
  machine — the codex record is the `[plugins."superpowers@…"]` section of
  `$CODEX_HOME/config.toml`, and environments that really redirect CODEX_HOME
  exist, so the env var is honored. The copilot record is `installedPlugins[]`
  in `~/.copilot/config.json` (JSONC with comments — the parser already copes).
  gemini follows the official extensions documentation, and opencode follows
  upstream's `.opencode/INSTALL.md` verbatim: one entry in the `plugin` array of
  the global `opencode.json`.
- **copilot commands are retried once.** With another copilot session running,
  install and uninstall failed once with os error 5 and succeeded on retry —
  measured, so the item retries exactly once.
- **Status is judged against the CLIs present on this machine.** Counting a
  missing gemini as a gap would leave the item partial forever and make every
  apply spin — absent CLIs are excluded from the target set and reported in the
  detail and the result message.
- **codex removal deletes exactly the ids detection found.** Editions installed
  through another marketplace really exist (`superpowers@openai-curated`) —
  reassembling the id from scratch would miss them. The marketplace registration
  stays: there is no guarantee we registered it, and other plugins from the same
  marketplace may use it.
- **grok and kimi are not wired, with reasons shown.** grok has an upstream
  command (`superpowers@xai-official`) but no CLI here to verify the
  detect/remove paths against; kimi installs only through the interactive
  `/plugins` command.
- **Not exclusive with `skill.superpowers`.** That edition acts on this
  repository only, this one on the whole machine — different planes, and
  "Claude as a project plugin plus everything else globally" is a legitimate
  combination. The note records that overlapping CLIs see the same skills twice
  when both are on.
- **Omission from `--set` does not remove global items.** `--set` declares "the
  state this repository should have" and removes items outside the list — but
  carrying global items on that rule means one unrelated `--set` run strips a
  machine-wide install. This was measured (a `--set` of two skills in a scratch
  repository also removed copilot's global superpowers) and is now blocked:
  removing a global item requires unchecking it explicitly in the TUI, through
  the review screen.

Because a global item's detect reads the home directory, the test harness now
redirects the home to a temp directory so TUI tests driving real items stop
depending on the developer machine's install state. One more item brings the
published file count from 143 to 144.

## superpowers and Matt Pocock can now be installed as shared skills (2026-08-15, 1.12.0)

**Both items reached Claude Code and nothing else.** 1.11.1 corrected the
reasons to say that upstream supports other CLIs — but saying it is not the same
as opening the road. There is now a second edition of each that lands in the
shared `.agents/skills`, where 6 of the 10 CLIs read it natively (measured) and
the remaining three reach it through the junctions the bootstrap creates.

- **`skill.superpowers`** — 14 skills. `skill.mattpocock-skills` — 35. For Matt
  Pocock this is not a side road: upstream documents
  `npx skills add mattpocock/skills` itself.
- **Exclusive with the plugin edition.** Turning both on would register the same
  skills twice, once from the plugin cache and once from the shared directory.
  The exclusivity mechanism built for the commit templates carries over as-is:
  the TUI clears the sibling, and `--set` with both is rejected. The labels are
  split too — `superpowers (plugin)` / `superpowers (skills)`.
- **What you give up is stated.** The skill edition gets no upstream hooks —
  superpowers loses the session-start hook that injects `using-superpowers` at
  the start of a conversation, while Matt Pocock has no hooks to lose.
- **An item that installs many skills cannot know what to delete.** The only
  evidence is `skills-lock.json`, which the registry leaves at the repository
  root. Only entries from the same source are removed, so several registry
  skills can coexist without touching each other. An item with `skill: '*'`
  must name an anchor skill for detect to look at, and omitting it fails at
  definition time.

**A lock-file leak was fixed along the way — it predates this change.** The
registry's remove leaves both the directory and the lock entry behind. We have
long deleted the directory, but the lock entry stayed, so a repository that had
finished uninstalling still had a `skills-lock.json` claiming the skill was
installed. That file is committed and shared, so a teammate restoring from it
would resurrect deleted skills. Now only our own entries are pruned, and the
file itself is removed when no skills remain.

This applies to the 5 existing registry skills too. Verified by real install and
removal: with superpowers' 14 skills sitting alongside diagram-design, removing
only superpowers deleted exactly 14 directories and 14 lock entries.

Two more items bring the published package from 141 files to 143.

## Unwired reasons corrected by re-measuring all 22 items (2026-08-15, 1.11.1)

**The detail panel's "why is this CLI not wired" was false in six places.** All
22 items were re-measured against upstream READMEs and the actual CLIs across
10 targets, and only the parts that contradicted reality were changed. Not one
line of install or uninstall logic moves — only the sentences on screen.

- **Upstream added support in three places since we last checked.** superpowers
  went from 11 harnesses in 6.2.0 to 14 in 6.3.0, and Grok Build was one of the
  additions (`grok plugin install superpowers@xai-official --trust`). ponytail
  also ships `grok plugin install DietrichGebert/ponytail --trust`, so "no
  plugin mechanism" was false — the correct reason is user scope. GSD went from
  1.9.1 to 1.10.0 and gained `--kilo`.
- **Whether that `--kilo` meant our Kilo Code was unresolved for a long time.**
  Settled by measurement: the 71 entries `--kilo --local` writes into
  `.kilo/skills/` are all loaded by the installed Kilo Code
  (@kilocode/cli 7.3.45).
- **`definePlugin`'s default reason was routing around verification.** When
  `unsupported` is omitted, all 9 CLIs get "Claude Code plugin only" — and ECC,
  Understand Anything, and Matt Pocock all passed through unverified that way,
  all three falsely. ECC ships native `codex plugin add ecc@ecc` support and
  installs Gemini (`.gemini/`) and Kimi (`.kimi-code/`) project-locally through
  `install.sh --target`. Understand Anything even has a direct Copilot CLI
  plugin install. Matt Pocock's upstream documents `npx skills add` — the very
  registry route this repository already uses.
- **Their real reasons are now stated.** For ECC, Codex has only the single
  active `CODEX_HOME` and no project scope, while the rest are blocked by the
  284 entries in skills/ that would swamp the shared directory. Understand
  Anything is user-scoped through both install.sh and the copilot plugin. Matt
  Pocock is not missing upstream support — we chose the plugin route.
- **Stepping back onto the fallback now fails a test.** A real item that uses
  `item.unsupported.claudePlugin` or `claudeSkill` is rejected. Both keys stay
  as the contract of `definePlugin` and `defineSkill`; only the path where an
  item rides on them without checking upstream is closed.

Judgments that were already correct were left alone — gstack's `--host`
(codex, opencode, kiro), impeccable's supported-tools list, bkit's separate
distributions, and GSD's `--gemini`. That last one was confirmed by measurement
too: `--gemini --local` prints the 2026-06-18 sunset notice and creates no files.

- **One place that said "presumably" without evidence is gone too.** bkit's
  Gemini port was described as "presumably succeeds to Antigravity", which had
  no basis — bkit-gemini is still a Gemini CLI extension through v2.0.7 and its
  README never mentions Antigravity once. What replaces it is the measured
  fact: its last push was 2026-05-20, so it has had no update since the Gemini
  CLI sunset.

Two stale counts were corrected along the way — ECC 281 → 284, Matt Pocock
22 → 35.

## The Diagram Design skill item (2026-08-15, 1.11.0)

**All three items in the design-sense group handled screens, and the spot for
drawings was empty.** Architecture diagrams, flowcharts, and sequence diagrams
still shipped in the default Mermaid skin, and the moment one landed in a deck
it read as foreign to the brand.

- **`skill.diagram-design`** — draws 27 diagram types as self-contained HTML
  with inline SVG. It also takes `.drawio` and `.mmd` sources and redraws them
  under the same rules, and an onboarding path pulls brand colors and fonts
  from a website URL to rewrite `references/style-guide.md`.
- **Not one line of new wiring.** Upstream lays the skill out at
  `skills/diagram-design/SKILL.md`, which the existing registry route reads as
  is. The `name` in SKILL.md matches the directory too, so it never takes the
  frontmatter fallback that `skill.taste` walks.
- **Upstream also ships `.claude-plugin` and `.codex-plugin` manifests.** All
  the plugin route adds is three entries in `commands/` (`/export-diagram`,
  `/import-drawio`, `/import-mermaid`), and those are thin wrappers that
  delegate to `skills/…/references/` — the substance all arrives through the
  shared skill. In exchange we avoid per-CLI directories and all 10 CLIs see it
  at once.
- **A real install and removal moved 147 files** (1 SKILL.md + 104 assets + 39
  references + 3 scripts). If the body arrives without its references, the
  install looks successful while the rules have no substance.

Two things bite when writing in a non-Latin script. The default fonts
(Instrument Serif, Geist, Geist Mono) carry no CJK glyphs, so labels fall back
to a substitute and the font stack in `references/style-guide.md` has to be
swapped. And PNG export needs `pip install playwright` plus
`playwright install chromium` separately — the skill surfaces the instruction
and stops rather than installing either for you.

One more item file brings the published package from 140 files to 141.

## Restoring the provenance 1.10.0 lost (2026-08-14, 1.10.1)

**1.10.0 was published from a local machine instead of through the workflow.**
`--provenance` attaches only with CI's OIDC token, so the attestation chain
running since 1.6.0 broke at that one version. npm does not allow republishing
a version that already exists, so 1.10.0 itself cannot be repaired.

- **The tag is what publishes.** Pushing a tag starting with `v` runs the
  workflow from the checks through to the release, so calling `npm publish` by
  hand skips that path. 1.10.0 went up by hand, and the workflow that followed
  failed because it could not publish the same version twice.
- **`npm pack --dry-run --json` is now read in both shapes.** From npm 12 the
  result is an object keyed by package name rather than an array. A check that
  assumed only the array caught `undefined`, and all 10 tarball assertions
  failed at once — the check had fallen behind, not the artifact.
- **This fix does not ride along in the package.** `files` holds only
  `install.mjs`, `lib/`, `README.md`, and `LICENSE`, so `test/` is never
  published.

`1.10.1` ships the same 140 files as 1.10.0. The contents are unchanged; only
the provenance is added.

## The Hallmark skill item (2026-08-10, 1.10.0)

**The design-sense group held two items, and both stood on "make something
new".** `plugin.impeccable` carries a design language and `skill.taste` handles
landing pages. Scoring a screen that already exists, or rebuilding its structure
from scratch, was an empty spot.

- **`skill.hallmark`** — it has four verbs. The default builds new UI, `audit`
  scores existing code against the anti-patterns without editing, `redesign`
  keeps the copy, IA, and brand while throwing out the structure, and `study`
  extracts the design DNA from a screenshot or URL you admire. Everything runs
  through 21 themes and 57 slop-test gates.
- **`study` can also emit a portable `design.md`** — only when asked. It runs
  opposite to the DESIGN.MD tab, which fetches already-published brand documents
  into `design-md/<provider>/<name>/DESIGN.md`: this one extracts from a
  reference the user picked and writes it at the project root. The format is
  Hallmark's own convention, so it does not mix with what the tab fetches.
- **Not one line of new wiring.** Upstream lays the skill out as
  `skills/hallmark/SKILL.md`, so the existing registry path (`npx skills add …
  --agent universal --copy`) drops it straight into `.agents/skills/hallmark`.
- **The `name` in `SKILL.md` matches the directory name** — the very point where
  `skill.taste` diverged, so it was checked. It is found by name without falling
  back to the frontmatter scan.
- **All 106 files under `references/` are copied along with it** (measured
  2026-08-10). If only the skill body arrived and the references did not, the
  install would look successful while the substance of the rule-set was entirely
  missing — a real install and removal were each run once to confirm.
- **Upstream documents Cursor and Codex paths too, but they are per-CLI
  directories** (`.cursor/rules`, `~/.codex/skills`). One shared path covers all
  10 at once, so that route is not the narrower one — `supports` is every CLI.

`1.10.0` ships 140 files — the 139 of 1.9.0 plus the one item file.

## Splitting the documents into English and Korean (2026-08-03, 1.9.0)

**The screen and the logs were fully translated back in 1.2.0, yet the documents
that explain the tool were Korean-only.** A user who got past the first screen in
English was stopped at the very next step — following the link from the npm page
led to nothing they could read.

- **The base names belong to the English editions.** `AgentSetup-README.md` and
  `AgentSetup-README-CHANGES.md` are English, and the Korean editions carry
  `.ko.md`. The repository had already settled on English as the reference
  language (the catalog originates in English), and the links on the published
  package page point at those two names, so moving the files would break them
  outside the repository.
- **Links follow the language of the document.** The English usage doc links to
  the English changelog, the Korean usage doc to the Korean changelog. Only the
  language switcher sits at the head of each document as a single line — nowhere
  in the body does the language you are reading change out from under you.
- **The root `README.md` and `agent-installer/README.md` were matched to their
  sections' language.** The latter holds an English section and a Korean section
  in one file, so the same link appears twice — and until now both pointed at the
  Korean document. The changelog link, missing from both places, was added too.
- **Only one piece of Korean is left in the English editions.** It is
  `'미리보기'`, the string in the width-computation bug the 1.8.0 entry describes —
  that an 8-column Korean word was truncated in a column of width 7 is the fact
  itself, so translating it would break the explanation.

`1.9.0` ships with the same 139 files as 1.8.0. The split documents live only in
the repository; the only change that rides in the package is the links in
`agent-installer/README.md`.

## A key to leave, and the commit template choice drawn as radios (2026-08-02, 1.8.0)

**The screen was failing to say two things: how to leave, and the fact that the
two language editions exclude each other.** Quitting was only `Ctrl+C` (abort)
and `Esc` (up to three times), so there was nothing to learn as "the key to
leave", and the two editions of the commit template were drawn as bracketed
checkboxes, saying "you can turn both on".

- **`Ctrl+Q` is the dedicated quit key.** It leaves in one press from either
  focus, search box or list, and from the review screen too. The letter `q` was
  avoided for the same reason as `Ctrl+F` and `Ctrl+D` — pressing any character
  in the list moves you up to the search box. Raw mode turns off the terminal's
  flow control (`Ctrl+S`/`Ctrl+Q`), so it is not intercepted.
- **The quit hint is pinned to the far right of the hint line.** The rest of the
  hints get truncated from the tail in a narrow terminal, and that is exactly
  when "how do I get out of here" matters most — string guidance that may be
  truncated together with guidance that must never disappear, and the latter
  always goes first. The spot survives even when a status message replaces the
  hints. Verified down to 24 columns.
- **Mutually exclusive items are drawn as radios.** `[ ]` is a universal signal
  for "you can pick several", which is a lie for items where only one edition can
  sit in one file. Changed to `( )`/`(×)`. The inner glyph is left alone — `●`
  and `•` have ambiguous East Asian width and get drawn two columns wide in some
  terminals, pushing the column.
- **The group header states the target file and the rule together.** `Commit
  message template · .gitmessage.txt · pick one`. Previously it sat under "Way of
  working", where the header told you nothing about what you were choosing. The
  labels also lead with the distinguishing word (`English commit template`).
- **The status line announces when a sibling is turned off.** A checkbox flipping
  silently reads to the user as their own mistake — and if the search had put the
  sibling off screen, there was no way to even see what happened.
- **The target file is shown by both the detail panel and the list.** The flat
  `--list` has no group headers, so there was no way to know what was being
  touched, and searching for `.gitmessage` did not match.
- **Fixed truncation in the detail panel's label column (regression).** The width
  computation measured only 'wired'/'not wired', so the Korean '미리보기' (8
  columns) was cut to `미리…` in a column of width 7. `pad` discards overflow, so
  it disappears silently. Now the width is derived from every label that can sit
  in that column.

`1.8.0` ships with the same 139 files as 1.7.0 — no new files, only screen and
wording changes.

## Shipping the commit message template through the TUI (2026-08-02, 1.7.0)

**Of the repository conventions, only the commit message template was still
handed around by hand.** The bootstrap wires up `AGENTS.md` and `.agents/skills`,
but `.gitmessage.txt` — what the team actually looks at every day — had to be
copied by someone and hooked up with `git config` individually. The installer now
ships it the same way as any other item: decided by scan, installed by checking,
removed by unchecking.

- **The CONFIG tab and `config.gitmessage.en`/`config.gitmessage.ko`.** Writes
  the chosen language edition to the repository root and points
  `git config --local commit.template` at it. The decision looks at both file
  content and repository config — if the file is placed but the setting is empty,
  the template never appears, so it is marked `partially installed`, and
  submitting again with the item still checked fills in just the setting.
  `--local` is explicit so that the same value in a global `~/.gitconfig` cannot
  make this repository look installed.
- **The two language editions exclude each other.** There is only one target
  file, so turning both on lets the later one silently overwrite the earlier —
  two checkboxes on screen would be lying about one file on disk. Turning one on
  turns the sibling off (including a sibling hidden by the search), and `Ctrl+A`
  turns on only one from the group without beating an edition you already chose.
  Passing both to `--set` ends in an error asking which one you meant.
- **Hand-written templates are not overwritten.** Only a switch between the two
  editions this tool wrote counts as an overwrite; any other content already
  there means refusal — the same rule as the bootstrap's "never overwrite
  existing configuration files". Removal is symmetric: the file is deleted only
  when its content is our edition, and `commit.template` pointing at someone
  else's value is left alone. This rule is why the file you just wrote is not
  lost when changing language runs in the order `[install en → remove ko]`.
- **No CLI coverage indicator.** This item is a repository convention rather than
  CLI wiring, so the question "how many out of 10" does not even apply — the
  hint's coverage line, the detail panel's wiring table, and the CLI filter all
  skip it.
- **Tests guard the item label width.** The label slot is 24 columns and overflow
  is truncated silently — and the place that gets cut may be exactly the tag that
  distinguishes the items (`…(Englis…`), which is easy to miss by eye alone.

`1.7.0` ships with 139 files.

## Recording non-wiring reasons against upstream evidence (2026-08-02, 1.6.0)

**A blanket "Claude Code only" reason was false information for five items.**
Verifying the upstreams of superpowers, bkit, impeccable, gstack, and GSD against
primary sources (READMEs, install scripts, npm tarballs, local installations)
showed that all five tools support CLIs beyond Claude — it is true that the
wiring is Claude-only, but stating the reason as "exclusive" is false for the
CLIs the upstream does support.

- **`definePlugin` and `defineSkill` accept per-item non-wiring reasons.** Only
  the CLIs passed in are overridden; the rest are filled from the existing
  blanket reason — a formalization of a pattern ponytail was doing by hand, so
  items that pass nothing are unchanged.
- **Five items' reasons made precise per CLI.** superpowers: per-harness separate
  installs for 5 CLIs; bkit: separate distributions (bkit-codex, bkit-gemini) for
  2; impeccable: "upstream supports it, but the npx install breaks the shared
  `.agents/skills` link, so it is not wired" for 6; gstack: `./setup --host` for
  3; GSD: runtime flags for 4. CLIs with no upstream path at all are distinguished
  as "no official install path".
- **Reflected the Gemini CLI → Antigravity succession.** Google shut down Gemini
  CLI on 2026-06-18 and designated Antigravity CLI as its official successor.
  GSD's gemini reason is now "removed upstream (succeeded by --antigravity)", and
  bkit-gemini is recorded as presumed succeeded. Antigravity is not in the CLI
  list, so it is stated in superpowers' and GSD's notes.
- **Pitfalls for future extension pinned down in comments.** GSD `--uninstall`
  removes the default, claude, when no runtime flag is given. The
  `--host cursor`/`slate` from gstack's README are rejected by setup (exit 1).
  impeccable's junction destruction is by design, not a bug
  (`isInProjectProviderLink`).

`1.6.0` ships with 136 files.

## Detail panel and live progress bar (2026-08-02, 1.5.0)

**Information that had been crammed into one list row moves down into a detail
panel, and how much of the apply is left becomes visible.** In an 80-column
terminal, appending status, CLI coverage, and non-wiring reasons onto a single
hint line cut the tail off entirely. During apply the screen looked frozen for
minutes — external commands were in fact running in order, but there was no way
to know.

- **A detail panel below the list.** It unfolds the full text of the item under
  the cursor across several lines — which CLIs it is wired into (with config file
  paths for MCP), which ones are not and why (identical reasons grouped into
  one), plus note and description. The hint line keeps only status and
  `CLI n/10` coverage. Panel height is determined **by terminal size only**, not
  by the cursor — a height that changed as the cursor moved would make the list
  bounce. When there is not enough room, the panel drops out entirely. `Ctrl+D`
  expands it to full screen.
- **A CLI filter for the other direction.** `Ctrl+F`/`Ctrl+B` cycle through the
  CLIs and drop items not wired into that CLI out of the list entirely. Where the
  detail panel shows "where is this item wired", the filter answers from the
  opposite direction: "what works in this CLI". Letter keys (`c`, `d`) were
  avoided deliberately — pressing any character in the list focus moves you up to
  the search box, so assigning `c` to the filter would make it impossible to type
  `codex` as a query.
- **External command execution became asynchronous so a progress bar can be
  drawn.** The alt screen is kept during apply and redrawn every 100 ms — the
  running item, command, elapsed time, and `done/total` count all update live.
  When command execution was synchronous, the event loop was blocked and the
  screen could not be redrawn.
- **`Ctrl+C` stops only at item boundaries.** An abort is only a request — the
  item currently running finishes first. Killing a package install or file write
  mid-command would leave a half-installed state. Items not yet started are marked
  "skipped". Skipped does not count as failure — it is excluded from both the
  failure tally and the exit code. Stopping on purpose is different from something
  going wrong.
- **Non-interactive and CI runs use plain text.** With `--set` and piped input,
  progress streams one line per item instead of a bar — so as not to pollute logs
  with ANSI control characters. The bootstrap does synchronous file work, so
  instead of a bar it prefixes each log line with a `[n/total]` step number.

`1.5.0` ships with 136 files.

## Upstream notice for the bundled copies (2026-08-01, 1.4.0)

**Filling in the one piece that was missing from honoring MIT.** The 74 DESIGN.md
files carried for offline installation are copies from
[awesome-design-md](https://github.com/VoltAgent/awesome-design-md), and upstream
is MIT. MIT permits redistribution but requires the copyright notice and
permission text to be included **with the copies**, and until now the package had
only a single source link in the README body. All 74 files are plainly a
substantial portion, so the notice is required.

- **`cache/awesome-design-md/LICENSE.md`.** Carries the upstream `LICENSE` text
  verbatim, with the source and "the original text is not modified" written
  above. The reason the file is not named `LICENSE` is that the publication check
  allows only one top-level `LICENSE` as an extensionless file — what satisfies
  the requirement is the content, not the name.
- **The pack test guards it.** It checks both that the file makes it into the
  tarball and that the copyright notice, permission text, and source link are
  actually in it. A single link line or an empty file does not pass — a silent
  omission would make the release itself violate the terms.
- **Bundle regeneration must not lose the notice.** `refresh-bundle` fetches the
  upstream `LICENSE` and compares it against ours, reporting any divergence. It
  does not overwrite automatically — our notice carries the source explanation we
  wrote, which would vanish if replaced by the original text, and a license change
  is something a human should look at and judge.

The files themselves contain no assets such as logos or fonts. They are color
hexes and prose analysis, and the body text actually says things like "this
typeface is proprietary, substitute an open-source one".

`1.4.0` ships with 134 files.

## Six new items and grouping by character (2026-08-01, 1.3.0)

**The classification you see while choosing changed from "what installs it" to
"what it does for you".** The tabs are PLUGIN·MCP·SKILL, i.e. installation
mechanisms. But within one tab, something that saves tokens sat next to something
that reviews your design, so there was no comparison to be made while choosing.
Character headers now appear inside the tabs — in the order **Token savings ·
Code understanding · Design sense · Way of working · External services**. It
simply reuses the group mechanism design.md already had, so the renderer was
untouched.

### Making unsupported CLIs visible **before** you choose

Until now the unsupported reason appeared **only on MCP items**. So a plugin that
goes into only two CLIs (`plugin.ponytail`) said not a single character on screen
about the other eight — there was no way to know while choosing, and it only came
out after applying.

- **`CLI n/10` goes right after the status.** The tail of the hint gets truncated
  in a narrow terminal, and that is exactly the moment you most want to know
  "does this item work in the CLI I use". **It is printed even when everything is
  supported** — no indicator and `10/10` mean different things. Without it, you
  cannot tell "we forgot" from "it all works" on screen.
- **The reason appears regardless of category.** CLIs with the same reason are
  grouped and written once, as in `Not wired in 9: codex·gemini·… — Claude Code
  only plugin`. If there is more than one reason, the split stays visible.
  Repeating it nine times only lengthens the lines and buries "what is missing
  and why".
- **It is attached to the pre-submit review screen too.** That is the last point
  where you can turn back. Items with full support stay quiet, though — a warning
  that becomes common is a warning nobody reads.

### The skill registry path — one install for 10 CLIs

The `--agent universal` project path of `npx skills add` (vercel-labs/skills) is
**`.agents/skills`** — the very directory this repository already uses as the
shared skills location. Claude, Kiro, and Grok reach it through the junction the
bootstrap creates, and the rest read that path natively, so **one install is seen
by all 10**. `--copy` leaves the real files behind — this is a place to commit and
share with the team, and links break after a clone.

- **`skill.caveman`** — cuts output tokens with caveman speech. Code and errors
  are left intact.
- **`skill.taste`** — an anti-slop frontend skill. The repository folder is named
  `taste-skill` while the `name` in `SKILL.md` is `design-taste-frontend`. The
  registry selects by name, so **judging by the directory name alone would keep
  reading it as 'not installed' even after installing it** — we read the
  frontmatter to find it.
- **`skill.karpathy`** — behavioral guidance that reduces over-engineering and
  vague completion criteria.

The registry's `remove` **prints "Done!" and still leaves the directory behind**
under `--agent universal` (measured). So removal deletes the leftover directory
ourselves, regardless of the command's result. Without that fallback, removal
looks successful and then reads as having come back to life on the next scan.

### The three shipped as plugins, and why

- **`plugin.ecc`** — ECC's `skills/` holds 281 entries. Installing it through the
  registry without `--skill` would cover the entire shared skills directory.
  Profile management is left to upstream and it is installed as a plugin.
- **`plugin.impeccable`** — the upstream multi-CLI path
  (`npx impeccable install --providers=… --scope=project`) is **not used**.
  Measurement showed that command replaces `.claude/skills` with a real
  directory, breaking the `.agents/skills` junction the bootstrap created — every
  shared skill vanishes from the Claude Code screen. On top of that, without both
  `--providers` and `--scope` it asks interactively, and on a non-TTY it silently
  chooses **global** and installs into the home directory.
- **`plugin.understand-anything`** — the `install.sh` for other CLIs clones into
  `~/.understand-anything` and links from the home directory. That is user scope,
  so it cannot be an item of this repository.

`caveman-code` was not added as an item. It is not a skill or a setting but a
**standalone terminal agent** installed with `npm install -g` — there is nothing
to wire inside the repository.

### On Node 20 not a single test was running

This surfaced the first time the release workflow ran. **Glob expansion in
`node --test "test/*.test.mjs"` is a Node 21+ feature**, so on 20 — declared as
our floor — it is treated as a literal path and ends in `Could not find`. The
tests did not fail; **not one of them ran**. Switched to convention-based
discovery (`node --test`), which behaves identically on every version from 18 up.

Running on 20 for the first time then showed a dependency integration test whose
premise had collapsed. **Node 20's `cpSync` on Windows passes extended-length
paths (`\\?\D:\…`) to the filter.** `relative()` cannot establish a relation with
`PKG_ROOT` so an absolute path comes back, its first segment becomes `\\?\D:`,
and no exclusion matches at all. `node_modules` was copied wholesale, so it was no
longer "a tree without dependencies", and it passed with the subject of the test
gone. We now strip the prefix before comparing, and **pinned the premise itself as
an assertion** — if the exclusion breaks again, it fails right there.

The third surfaced on Linux. The `parseDirSpec` check was using `D:\a=b\c`, but
backslash is a separator **only on Windows**. On POSIX that string is a filename
with no separator at all, so `basename` returning the whole thing is correct,
while the test read it as a failure. What is under test is "if there is a
separator in the id slot, do not treat it as an id", so it is now tested with
slash paths, and the backslash case is checked separately on Windows. The code was
right on both platforms from the start — it was the test that mistook one for the
other.

`1.3.0` ships with 133 files.

## Three token-saving tools at repository scope (2026-08-01, 1.3.0)

**Wiring the same tools at repository scope rather than user scope, and into
every CLI they can attach to rather than Claude Code alone.** Ponytail, Graphify,
and Headroom each address a different place tokens leak — in order, the amount
the model **writes**, the amount **read** while searching, and the amount actually
**sent**. All three upstream install guides use `--scope user` or
`~/.claude/skills` and only look at Claude Code. That leaves the session of the
colleague next to you leaking just the same.

- **`mcp.graphify` and `mcp.headroom` — registered into 10 CLIs' project settings
  at once.** They ride exactly the same path as the existing MCP items.
  `headroom` goes in with the same contract (`headroom mcp serve`) as the
  `server.json` upstream ships, and `graphify-mcp` takes no arguments and reads
  `graphify-out/graph.json` from the working directory, so the graph stays inside
  the repository too.
- **`plugin.ponytail` — two places, Claude Code and OpenCode.** Claude Code
  installs with `--scope project` like the existing plugin items, falling back to
  recording in `.claude/settings.json`. OpenCode **appends** one entry to the
  `plugin` array in `opencode.jsonc` — this is the only code in this repository
  that touches an array, so preservation of existing entries, idempotence, and
  refusal when `plugin` is not an array are all pinned down by tests. Overwriting
  wholesale would silently erase settings the user wrote.
- **Binaries are not installed.** The two MCP items assume `graphify-mcp` and
  `headroom` are on PATH, and when they are not, the item note shows the
  `uv tool install` command. Same rule as `mcp.codebase-memory` — the installer
  only wires.
- **The proxy (`headroom wrap claude`) is not an item.** It is a way of running
  with nothing to put in repository settings, so it is documented only as a note.

Ponytail is not wired into the other 8 CLIs. Codex, Copilot, and Gemini have
upstream install paths but all of them are user-scoped, and the rest have no
plugin mechanism at all, so the rules would have to be transcribed into
`AGENTS.md`. Both are written on screen as the item's unsupported reason — a
visible reason beats a silent omission.

## Internationalization (2026-07-31, 1.2.0)

**Fixed what stopped anyone who does not read Korean at the very first screen.**
It was published to npm, but roughly 289 user-visible strings were all in Korean.
If you cannot read the first line of `npx @rch4com/agent-setup --help`, there is
no second.

- **English is the reference language.** Every key originates in the English
  catalog and Korean is second. The language for a run is decided in the order
  `--lang <en|ko>` → `AGENT_SETUP_LANG` → `lang` in the install record → OS
  detection → `en`, earlier winning. Unsupported values are skipped silently, but
  a value **explicitly given** with `--lang` is rejected — what the user typed in
  must not be silently ignored.
- **The translation scope is everything the user sees.** 5 kinds of `--help`, the
  TUI, bootstrap and install logs, `status` and `update` output, and error
  messages.
- **No global singleton.** After the locale is settled, `t` is built and passed
  down on the options bag that already existed. That way the pure reducer
  (`state.mjs`) still imports nothing, and locales do not contaminate each other
  when tests run in file-level parallel. **Zero new dependencies** — `lib/i18n/`
  is a leaf module that imports nothing, so `bootstrap.isolation.test.mjs`
  upholds that invariant as-is.
- **Language cycles with Enter on the first row of the interactive screen.** No
  separate popup. Even trapped in a language you cannot read, repeating Enter
  gets you out. The chosen value is saved immediately to `lang` in
  `.agent-kit/agent-setup.json` and carries into the next run, creating the record
  if there is none. A write failure does not kill the screen — language is an
  incidental setting, and dying here would make the installer itself unusable.
- **The record format version stays at 1.** `lang` is an optional field addition,
  so an older tool reading it simply ignores it. Bumping it would have blocked
  every repository holding an existing record.
- **Where the options bag does not reach, `LocalizedError`.** Repository detection
  and record-reading errors can be thrown *before* the locale is settled. The
  `.message` is filled in English at construction so the stack trace survives, and
  a single entry point re-renders `.key` in the active locale.
- **Sections and groups were split from display strings into ids.**
  `SECTION_ORDER` was the sort key, the tab name, and an element of the state all
  at once, so translating it broke the ordering. The search text now includes the
  id, the English label, and the current-language label together, so `plugin`
  finds it even on a Korean screen.
- **Only the launcher error text is an exception, printed bilingually.** It is the
  line printed when Node is absent, where the i18n machinery cannot run at all.
  `-Lang` was added to `setup-agents.ps1` — `.sh` passes it through automatically
  with `"$@"`, but `.ps1` uses named parameters, so `--lang` never reached it.

Comments and commit messages stay in Korean. They are for maintainers, and
`.gitmessage.txt` requires a Korean body. The bodies of the 76 bundled `DESIGN.md`
files are provider originals and are not translation targets either.

### Pinning missing translations down with tests

There are two directions. The English locale is run across the whole CLI surface
and asserted to contain no Hangul in its output (`i18n.en.test.mjs`), and **the
reverse** — English sentences left in Korean output — is checked too
(`i18n.ko.test.mjs`). While nobody was looking at the latter, `writeRecord`'s
English fallback was printing one line in English right in the middle of Korean
output.

The catalogs themselves are checked as data: whether en and ko have the same key
sets, the same `{placeholder}` sets, and the same value types; whether `t()`
throws on unknown keys or missing placeholder values; and whether row labels'
display width stays within `LABEL_WIDTH` in both locales. The width constant is
imported from `render.mjs` rather than copied — two values drifting apart would
silently render the rule meaningless.

`1.2.0` ships with 124 files.

## Install record and update (2026-07-30, 1.1.0)

**Fixed a state in which a file, once created, was never updated.** `files` in
`manifest.mjs` was "create only if absent" and `blocks` appended only when the
marker was missing, so improvements to a template had no way of reaching an
existing repository.

- **The install record `.agent-kit/agent-setup.json`.** It is committed and holds
  the wiring version, the chosen items, and a hash per managed file. The
  documented "there is no state file" principle split in two — **the scan is
  reality, the record is intent**. The record does not replace the decision; it
  adds reproducibility and version pinning.
- **`update`.** Moves only files matching the recorded hash to the newest
  template, leaving files the user edited alone and reporting them as drift. It
  creates missing files, which is how support for new tools arrives through this
  path. `--force` overwrites drifted files too, but is allowed **only when the
  working tree is clean** — git is the only way to undo it.
- **`status`.** Shows intent, reality, and version side by side, with `--json` for
  use in CI. The update decision is obtained by calling the same function as
  `update` in dry-run mode, so the two commands cannot give different answers.
- **`bootstrap --adopt`.** Brings repositories that copied the installer into the
  record system. It creates no files and adopts **only files identical to the
  template**. Stamping a hash onto current content as-is would disguise a file you
  had already edited as "exactly what we wrote", and the next `update` would blow
  it away.
- **Hashes are computed after normalizing line endings to LF.** `.gitattributes`
  is `text=auto`, so a Windows working tree is CRLF. Hashing the raw bytes would
  make every file show up as drift in that environment.
- **Blocks are replaced between the markers only.** Anything the user wrote around
  them in `CLAUDE.md` and `GEMINI.md` survives.

The existing commands (`bootstrap`, `--list`, `--set`, `design`) work as before.
A version mismatch is only reported; a strict check that aborts was deferred to
the next step that reshapes the command surface — aborting here would kill
existing users' runs.

### Removing foreign matter from the published package

In the `1.1.0` publish log,
`lib/items/.omc/state/sessions/…/pre-tool-advisory-throttle.json` was found riding
in the tarball and removed. It is a session state file created by a local tool and
it went into `1.0.0` as well (1 of 116 files). Its content is only hook throttle
timestamps and advisory text, so there are no secrets.

The cause is that **`files` in `package.json` takes precedence over
`.gitignore`**. The `.omc/` at `.gitignore:435` worked correctly for git and kept
it untracked, but because `lib/` was listed in `files`, npm unconditionally took
everything under it. `.npmignore` cannot block it either.

The pack verification test was looking only at top-level paths and missed what was
lodged under `lib/`. Two more checks were added.

- Failure if **any segment of the path starts with `.`**
- Failure if the extension is anything other than `.mjs`, `.json`, `.md`, or
  `LICENSE`

`1.1.0` ships with 119 files.

## npm publication (2026-07-30)

It became usable without copying files. The installer is published to npm as
`@rch4com/agent-setup`.

The name is scoped because **the unscoped `agent-setup` cannot be used**. npm
blocks similar names, and `agent-setup` normalizes to the same thing as the
existing package `agentsetup`, so publishing is rejected with a 403. That
`npm view agent-setup` returns a 404 is not enough to confirm it can be published
— the restriction applies only at publish time. The `bin` name was left as
`agent-setup`, so the command after installation is short.

- **Wiring with `npx @rch4com/agent-setup bootstrap`.** The existing commands
  (`bootstrap`, `--list`, `--set`, `design`) work as before. The CLI surface did
  not change at this step.
- **Vendoring dropped out of what a team repository commits.** `agent-installer/`
  and the two launchers became optional. In offline environments, or when a
  committed entry point is needed, committing them alongside still works exactly
  as before.
- **Tests guard the tarball's contents.** Publication cannot be undone, so a
  top-level path whitelist, a ban on `test/` and `scripts/` leaking, the presence
  of the DESIGN.md bundle, and a 2 MiB ceiling are checked with
  `npm pack --dry-run --json`. The measured tarball is 0.58 MB, so the 76-file
  DESIGN.md bundle ships as-is.
- **MIT license added.** `files` cannot reach outside the package directory, so a
  copy sits at the root and in `agent-installer/`, and a test binds the two files
  so they cannot diverge.

## Second review pass applied (2026-07-30)

Items left over from the earlier review. Four things changed in behavior.

- **Link-escape checks on the MCP and plugin write paths.** Only the bootstrap,
  design.md, and gstack were doing realpath checks, while the widest write paths
  of all — MCP registration/removal across 10 CLIs and the plugin record in
  `.claude/settings.json` — remained at lexical checks. If a `.codex` or `.claude`
  inside the repository was a junction pointing at the home directory, choosing a
  single item created or modified global configuration.
- **Windows shell quoting.** Changed from quoting only when there is a space to
  always quoting. Under `D:\R&D\repo`, the gstack clone command split in two at
  the `&`. The POSIX side moved to single quotes, which also blocks `$(...)` and
  backticks.
- **Remote response size cap (8 MiB).** A time limit does not stop a response
  where "data keeps arriving", so an endless body was read until memory filled.
  The bundle regeneration script moved from bare `fetch` to `netFetch` so it is
  subject to both limits.
- **Rejection of mutually exclusive flags.** `--list --set a` silently discarded
  `--set`, and `design --preview x --set y` discarded `--set`. They are rejected
  for the same reason unknown arguments are.

Beyond that, bidi overrides and zero-width Unicode formatting characters are
stripped together from remote text that goes to the screen; the unused dependency
`@clack/prompts` was deleted (the TUI uses only the Node standard library); and
the undocumented `.kilocode/mcp.json` and the bundle count (76) were corrected in
the docs.

## Code and documentation review applied (2026-07-29)

Items from the full review. Four things changed in behavior.

- **Blocked command injection in preview.** The Windows opener used
  `cmd /c start`, so an `&` in a name coming from a remote README executed as a
  command. Three layers now block it — webUrl encoding, catalog name validation,
  and rundll32, which does not go through a shell — and only http(s) URLs or paths
  that actually exist may be opened.
- **`.vscode/settings.json` negation entry added.** It is the file where
  `chat.useAgentsMdFile` lives, and in repositories that ignore `.vscode/*` it was
  not committed and therefore never propagated to the team.
- **Argument handling.** The root and design parsers changed from ignoring unknown
  arguments to rejecting them, and value flags were unified to accept the
  `--flag=value` form too. `--help` was added at the root, and the discarded
  `--skill-mode` is now passed through to the interactive screen.
- **Link-escape checks on the installer's write paths.** design.md
  install/removal, gstack clone/delete, and `.gitignore` writes were doing only
  lexical checks.

Beyond that, dry-run now reports MCP and design.md changes, network calls got a
20-second limit, and control characters in remote text are kept off the screen.
The docs corrected or newly documented the `--tui` naming, Copilot's differing
stdio MCP format, and the third-party commands the installer runs.

## GitHub Copilot support (2026-07-29)

- GitHub Copilot CLI and VS Code Copilot added to the supported tools. Both read
  the root `AGENTS.md` and `.agents/skills` natively, so no import wiring or skill
  adapter is needed.
- Project MCP is `.github/mcp.json` for Copilot CLI (`mcpServers`, local servers
  as `type: "local"`) and `.vscode/mcp.json` for VS Code (`servers`, local servers
  as `type: "stdio"`). The installer's MCP registration targets grew from 8 to 10.
- `.github/copilot/settings.json` was created as the place for team-shared
  settings, and the personal override
  `.github/copilot/settings.local.json` is `.gitignore`d.
- VS Code needs the `chat.useAgentsMdFile` setting to read `AGENTS.md`, so the key
  is added to `.vscode/settings.json` only when absent (existing values
  preserved). For this, an `ensureJsonKeys` executor was added to the bootstrap —
  handled by text insertion with no external dependency, preserving comments and
  formatting.
- Because `VisualStudio.gitignore` ignores `.vscode/*`, the negation entry
  `!.vscode/mcp.json` was added alongside.
- Cloud coding agents are out of scope — their instructions are already covered by
  `AGENTS.md`, and MCP is configured in GitHub web settings rather than in
  repository files.

## Antigravity support (2026-07-18)

- Antigravity (Google agent IDE/CLI) added to the supported tools. It natively
  recognizes the root `AGENTS.md` and the `.agents/` directory, so the existing
  shared `AGENTS.md` and `.agents/skills` are used as-is — no import wiring,
  adapter, or new files needed.
- MCP is configured only in the home-global location
  (`~/.gemini/config/mcp_config.json`), and there is no project-scope MCP file, so
  it falls outside the script's scope → excluded from agent-installer's project MCP
  registration targets as well.
- Reflected only in generated document wording and the tool list in the completion
  summary (no structural change).
- The request to apply a root `.mcp.json` was declined — checking Google's official
  forum confirmed Antigravity does not support project-scope MCP (it is a feature
  request) and does not read a root `.mcp.json` (that claim was an error in an
  unofficial brain note).

## Matt Pocock skills plugin item (2026-07-17)

- `plugin.mattpocock-skills` added to agent-installer — installs the
  `mattpocock-skills@mattpocock` plugin (22 engineering and productivity skills)
  from the Claude Code marketplace `mattpocock/skills` at project scope.

## Grok Build support (2026-07-17)

- Grok Build (xAI grok CLI) added to the supported tools. It reads the root
  `AGENTS.md` natively, so no import wiring is needed.
- Project settings `.grok/config.toml` created (project scope covers only
  mcp_servers, plugins, and permission rules).
- `.grok/skills` set up as a junction/link/copy of `.agents/skills` and added
  automatically to `.gitignore`.
- A grok MCP adapter added to agent-installer — MCP items are now registered into
  8 CLIs' project settings at once.
- The official MiniMax CLI (`mmx`) is excluded from support because it is not a
  coding agent (it has no project conventions). A skill install item was
  considered and rolled back.

## agent-installer added (2026-07-17)

- Added `agent-installer/`, a self-contained console tool that installs/removes
  plugins, MCP servers, and skills chosen with checkboxes. It decides by scanning
  the actual config files with no state file, and supports the non-interactive
  `--list`, `--dry-run`, and `--set` modes.

## Kimi Code support

- Uses the root `AGENTS.md` and `.agents/skills` natively.
- Project MCP file `.kimi-code/mcp.json` created.
- The machine-specific `.kimi-code/local.toml` added to `.gitignore`.

## Kilo Code / Kiro support

- Project-local `kilo.jsonc` and `.kiro/settings/mcp.json` created.
- `.kiro/skills` set up as a junction/link/copy of `.agents/skills`.
- Nothing is written to the user home directory or global agent settings.
