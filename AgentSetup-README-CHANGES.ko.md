# 변경 이력

**한국어** · [English](AgentSetup-README-CHANGES.md)

최신 항목이 위에 옵니다. 상세 사용법은
[AgentSetup-README.ko.md](AgentSetup-README.ko.md)를 참조하세요.

## anime-character-ai-guide 스킬 (2026-12-31, 3.6.0)

- **`skill.toyxyz-anime-character-ai-guide`.** `toyxyz/Anime-Character-AI-Guide`(코드 MIT, 가이드·프리셋·메시
  CC BY 4.0). 참고 그림에 3D 애니 얼굴·몸을 맞추는 도구 Face Lab과 모델링 가이드. 상류에 `SKILL.md`가 없어 저장소
  전체(약 270MB)를 `.agents/skills/anime-character-ai-guide`에 clone하고, 상류 `AGENTS.md`를 가리키는 `SKILL.md`를
  더합니다. 저장소 범위만 지원하고, 폴더를 `.gitignore`에 넣으므로 팀원은 각자 설치합니다.
- **설치하지 않는 것.** Node.js 20+와 옷·머리·소품을 만들 모델링 프로그램.
- **작업물 보호.** 상류 지침은 결과물을 clone 폴더 안에 쓰라고 합니다. 설치한 스킬은 폴더 밖에 쓰도록 안내하고,
  폴더 안에 직접 넣거나 고친 파일이 있으면 제거를 멈춥니다.
- **주의.** 상류 메시가 든 결과물을 배포하면 출처를 적어야 합니다.
- **검증.** `npm test` 779 통과, 두 런처 dry-run과 두 번 실행 멱등, 저장소 범위 설치·재실행·갱신·제거와 제거 중단,
  Windows에서 상류 예제의 얼굴 맞춤과 저폴리 몸 생성.
- **미검증.** 각 CLI에서 스킬 호출, 캐릭터 전체 제작, macOS·Linux 실설치.

## Marketing Skills 플러그인 (2026-12-30, 3.5.0)

- **`plugin.coreyhaines31-marketingskills`.** `coreyhaines31/marketingskills`(MIT). 카피·CRO·SEO·광고·가격·이메일·
  출시·영업 등 마케팅 스킬 53종을 담은 플러그인. 상류 마켓 명령으로 Claude Code(저장소·전역)와 Codex(전역)에
  설치합니다. 먼저 `product-marketing`으로 제품 설명(`.agents/product-marketing.md`)을 만들면 나머지 스킬이 읽습니다.
- **배선하지 않는 것.** OpenCode·Antigravity·Copilot. 상류는 `npx skills add`를 안내하지만 `image`·`video`·`ads` 같은
  흔한 이름 53개가 공유 디렉터리에서 다른 스킬과 부딪히기 쉽습니다. VS Code에는 플러그인 설치 명령이 없습니다.
- **주의.** 스킬 설명 53개가 세션마다 약 5,100토큰을 씁니다. 일부 스크립트는 Node 18+ 또는 Python 3가 필요하고
  (설치하지 않음) 대상 사이트와 공개 자료에 접속합니다. 일부 스킬은 후원사 도구를 ◆로 표시해 언급합니다.
- **검증.** `npm test` 777 통과, 두 런처 dry-run과 두 번 실행 멱등, Claude Code 저장소 범위 설치·재실행·제거,
  상류 명령을 직접 실행한 Codex 설치(스킬 53개).
- **미검증.** Claude Code 전역 실설치, 이 설치기를 통한 Codex 설치·제거, 스킬 실제 사용, macOS·Linux 실설치.

## claymation 스킬 (2026-12-29, 3.4.0)

- **`skill.fournarin-claymation`.** `fournarin/claymation`(MIT). 손자국이 남은 점토를 한 컷씩 찍은 듯한 클레이
  스톱모션 장면·루프·웹 페이지·작은 게임을 three.js 코드로 만드는 스킬. 외부 3D 모델이나 영상 생성 AI를 쓰지
  않습니다. 약 765KB만 복사합니다(훅·API 키 없음). 저장소·전역 범위를 지원합니다.
- **설치하지 않는 것.** 렌더 전에 스킬 폴더에서 실행할 `npm install`(약 40MB)과 Node 22+, MP4·WebP·GIF용 ffmpeg,
  상류의 브라우저 그리기 페이지와 갤러리.
- **주의.** 스킬을 다시 설치하거나 갱신하면 `node_modules`가 지워져 `npm install`을 다시 해야 합니다. 저장소
  `.gitignore`에 `node_modules/`가 없으면 40MB가 커밋 대상이 됩니다. 설치기는 이 줄을 넣지 않습니다.
- **검증.** `npm test` 777 통과, 두 런처 dry-run과 두 번 실행 멱등, 저장소 범위 설치·재실행·갱신·제거,
  Windows·Node 22에서 상류 예제 장면의 PNG 렌더.
- **미검증.** 전역 실설치, 영상 출력, npm 12의 `gl` 설치 승인, 에이전트로 새 장면 만들기.

## anime-pilot 스킬, ARTEX·Stop-Artex-Against 안내 (2026-12-28, 3.3.0)

- **`skill.andrewtdiz-anime-pilot`.** `andrewtdiz/anime-pilot`(MIT)의 스킬 `anime-character-in-code`. 참고 그림을
  재서 애니풍 3D 캐릭터를 코드로 만드는 방법으로 three.js·Unity·Godot·Unreal·Blender·Clay를 다룹니다. 약 43KB만
  복사합니다(훅·API 키 없음). 저장소·전역 범위를 지원합니다.
- **설치하지 않는 것.** 비교 스크립트용 Python·Pillow, 렌더링 엔진, 상류의 Clay Engine 데모와 캐릭터 코드, MIT 대상이
  아닌 `prompt/`의 참고 그림.
- **따로 설치하는 앱 안내.** README 표에 자율 침투 테스트 플랫폼 `BaaRai/ARTEX`(AGPL-3.0)와 이를 막는 방어 자료 모음
  `JoasASantos/Stop-Artex-Against`(MIT)를 더했습니다. 둘 다 clone해서 쓰는 저장소라 설치기 항목이 아닙니다. 소유했거나
  허가받은 대상에만 쓰세요.
- **검증.** `npm test` 777 통과, 두 런처 dry-run. `anime-pilot`은 두 런처 두 번 실행 멱등, 저장소 범위
  설치·재실행·제거, 설치된 `compare.py` 실행.
- **미검증.** `anime-pilot` 전역 실설치와 캐릭터 제작, ARTEX 설치·실행, Stop-Artex-Against의 탐지 성능과 규칙.

## teardown 스킬 (2026-12-27, 3.2.0)

- **`skill.elvarofficial-teardown`.** `elvarofficial/teardown`(MIT). 엔진·랜딩 기어·보행 링크 같은 실제 기계를
  분해해 볼 수 있는 대화형 3D 시뮬레이터(오프라인 HTML 한 장)로 만들고, 60fps 영상으로 녹화할 수도 있는 스킬.
  예제 기계 3종을 포함해 약 16MB를 복사합니다(훅·API 키 없음). 저장소·전역 범위를 지원합니다.
- **설치하지 않는 것.** Node 20+, ffmpeg(영상), Python 3(소리). 첫 사용 전에 복사된 스킬 폴더에서
  `npm install && npx playwright install chromium`을 실행하세요. 스킬을 다시 설치하거나 갱신하면 `node_modules`가
  지워져 `npm install`을 다시 해야 합니다.
- **검증.** `npm test` 777 통과, 두 런처 dry-run과 두 번 실행 멱등, 저장소 범위 설치·재실행·제거, 상류 예제
  `v8-live` 빌드.
- **미검증.** 전역 실설치, 영상·소리 렌더링, 만든 페이지의 브라우저 표시.

## 제품·디자인·보안 원칙 문서 (2026-12-26, 3.1.0)

- **프로젝트 문서가 아홉 개로.** 부트스트랩이 `docs/product.md`·`docs/design.md`·`docs/security.md`를 더
  만듭니다. 제품·디자인·보안 원칙을 코드 옆에 두어 에이전트가 짐작하지 않게 하려는 것입니다. 다른 문서와 같이
  `Status: draft`와 인터뷰 가이드가 있는 초안이며 영어·한글판이 있습니다.
- **`AGENTS.md` 안내.** "제품·디자인·보안 원칙" 절이 어떤 변경 전에 어느 문서를 읽을지, 요청이 원칙과 충돌하면
  어떻게 할지 알려 줍니다. `docs/review.md` 체크리스트와 `README.md` 링크 목록에도 더했습니다.
- **기존 저장소.** 다음 `bootstrap`·`update`에서 새 문서 세 개와 `AGENTS.md`의 새 절이 들어갑니다. 초안이 다시
  생기므로 인터뷰를 마치고 지운 "문서 인터뷰" 절도 돌아옵니다. 직접 쓴 `docs/design.md` 등이 있으면 본문을
  지키고 빠진 절만 덧붙입니다. 원하지 않으면 그 문서 제목 아래에 `> Status: ready`를 먼저 적으세요.
- **`mcp.ahujasid-blender` 안내 정정.** 상류 라이선스를 GPL-3.0(2.4.0부터)으로 고치고, 애드온을 설치한 뒤 Blender의
  Preferences → Add-ons에서 켜는 단계를 더했습니다.
- **검증.** `npm test` 777 통과, 두 런처 dry-run, 스크래치 저장소에서 두 런처를 두 번씩 실행해 멱등 확인.
- **미검증.** 에이전트가 새 절의 안내대로 문서를 읽고 인터뷰하는지, macOS·Linux 런처 실행.

## 항목 id에 제작자 표시 (2026-12-18, 3.0.0)

- **id 변경.** 상류 항목 111개의 id와 `lib/items/` 파일명을 `<구분>.<제작자>-<이름>`으로 바꿨습니다(예:
  `skill.open-code-review` → `skill.alibaba-open-code-review`). 이름이 같은 다른 제작자의 항목을 나중에
  추가해도 겹치지 않게 하려는 것입니다. 이름이 이미 제작자로 시작하는 `mcp.notion`·`mcp.supabase`·`mcp.vercel`·
  `plugin.mattpocock-skills`·`skill.mattpocock-skills`와 `config.gitmessage.*`는 그대로입니다.
- **호환성.** 설치 상태는 매번 탐지하므로 이미 설치된 항목은 그대로 인식됩니다. 다만 `--set`에 옛 id를 쓰던
  스크립트는 새 id로 바꿔야 합니다.
- **검증.** `npm test` 776 통과. 파일명 = id이고 상류 GitHub 소유자로 시작하는지 확인하는 테스트를 추가했습니다.

## pixelbanana·DemoLab·innerview·TokenEconomizer·sprite-gen (2026-12-15, 2.39.0)

- **`skill.pixelbanana`.** `pkid9212/pixelbanana-skills`(MIT). Gemini(Nano Banana)로 정확한 N×N 픽셀 아트와
  스프라이트 시트를 만드는 스킬 2종(pixelbanana·pixelbanana-anim). anim이 pixelbanana의 도구를 써서 둘을 함께
  넣으며 저장소 범위 전용입니다. API 키 대신 Claude in Chrome으로 Gemini 웹을 조작해 Claude Code와 확장 연결이
  필요하고, Python 3.11+·numpy·pillow·scipy는 설치하지 않습니다. 결과는 스킬 폴더의 `lab/Test/`에 쓰입니다.
- **`plugin.demolab`.** `google-gemini/demolab`(Apache-2.0). Gemini 팀의 스킬 3종(deep-research·
  gemini-frontend-design·nano-banana-parallax) 플러그인. Claude Code(저장소·전역)·Codex(전역)는 마켓으로,
  Antigravity(전역)는 `agy plugin install`로 설치합니다. nano-banana-parallax는 Node 22+·npm 의존성·Chromium과
  `GEMINI_API_KEY`가 필요하며 설치하지 않습니다.
- **`skill.innerview`.** `asleworks/innerview`. 작업 전에 목적·전제·취향을 인터뷰로 꺼내는 한국어 스킬. 상류에
  LICENSE가 없어 설치 때 상류에서 직접 받습니다.
- **`plugin.tokeneconomizer`.** `microsoft/TokenEconomizer`(MIT). 배운 저장소 사실 주입·안 쓰는 도구 제거·실패
  루프 감시로 토큰 비용을 줄이는 훅 플러그인. Claude Code(저장소·전역)에 GitHub 마켓으로 설치합니다. Python 3.10+가
  필요하고, 기본 설정에서 루프 감시가 `claude -p`(haiku)로 모델을 호출해 과금되며, `~/.tokeneconomizer`는 제거
  후에도 남습니다. Codex·Copilot CLI·Antigravity·OpenCode는 상류 경로를 실측하지 못해 배선하지 않았습니다.
- **`skill.sprite-gen`.** `aldegad/sprite-gen`(Apache-2.0). 2D 게임 스프라이트·애니메이션 아틀라스·이미지·로고·
  짧은 영상을 만드는 스킬(약 72MB). 첫 사용 때 스킬 폴더에 `.venv`를 만들고, 생성용 로그인·API 키와 ffmpeg·
  img2webp·node·rife-ncnn-vulkan은 설치하지 않습니다.
- **검증.** `npm test` 775 통과, 두 런처 dry-run, 스크래치 저장소에서 다섯 항목 모두 저장소 범위 설치·재실행 멱등·
  제거. TokenEconomizer는 설치 후 `status` 동작까지 확인.
- **미검증.** 전역 범위 설치, Codex·Antigravity 실설치(demolab), 각 스킬의 실제 생성, macOS·Linux.

## Vox Director (2026-12-11, 2.38.0)

- **`skill.vox-director`.** `alisa0808/vox-director`(MIT). 주제 한 줄(또는 토킹헤드 영상, 인물·제품 사진 한
  장)을 대본·콜라주 키프레임·모션·내레이션·음악·자막을 갖춘 Vox식 종이 콜라주 해설·광고 영상으로 만드는
  스킬입니다(훅 없음). 저장소 루트 스킬이라 쇼케이스 영상을 포함해 약 31MB를 공유 `.agents/skills`에
  복사합니다. 생성에 쓰는 유료 Atlas Cloud API 키(`ATLASCLOUD_API_KEY`), ffmpeg·ffprobe, Python 3·Pillow
  (로컬 키프레임 엔진·립싱크 검사는 numpy도)는 설치하지 않습니다.
- **검증.** `npm test` 775 통과, 두 런처 dry-run, 스크래치 저장소에서 저장소 범위 설치·재실행 멱등.
- **미검증.** 전역 범위 설치, 제거, API 키를 쓴 영상 생성, macOS·Linux.

## Anatomy (2026-12-10, 2.37.0)

- **`skill.anatomy`.** `wheresryan22/anatomy`(MIT). 기술 개념을 실제 기계로 바꿔 작은 부품이 많은 대화형
  아이소메트릭 SVG 그림으로 그리는 스킬입니다(WebGL 셰이더·3D 회전·A4 PDF 인쇄 포함, 훅 없음). 저장소 루트
  스킬이라 예제 8종·PDF를 포함해 약 27MB를 공유 `.agents/skills`에 복사합니다. Node 20.10+와 검사·스크린샷·
  인쇄용 Chrome·Chromium(`CHROME_PATH`)은 설치하지 않습니다. 커뮤니티 갤러리 게시는 요청할 때만 하고
  `--submit` 없이는 git·gh 명령만 출력합니다.
- **검증.** `npm test` 775 통과, 두 런처 dry-run, 스크래치 저장소에서 저장소 범위 설치·재실행 멱등.
- **미검증.** 전역 범위 설치, 제거, 스킬로 그림 생성과 Chrome 검사, macOS·Linux.

## text-to-cad (2026-12-10, 2.36.0)

- **`plugin.text-to-cad`.** `earthtojake/text-to-cad`(MIT). 문장으로 3D 부품·조립품을 build123d 파이썬으로 설계해
  STEP·STL·3MF·GLB·DXF로 내보내고 가공성 검사·응력 해석·도면·렌더·KiCad 기판·슬라이스·URDF/MJCF를 다루는 스킬
  9종(훅 없음)입니다. 상류 `latest` 브랜치 마켓으로 Claude Code(저장소·전역)·Codex(전역, `cad` MCP 포함)·
  Copilot CLI(전역)에, Antigravity(전역)에는 `main`에서 설치합니다. PATH에 `cad`가 없으면 `uv tool install cad`를
  함께 실행합니다(제거는 플러그인만). PATH 수정·전체 앱 설치·자동 갱신을 켜는 상류 원라이너는 쓰지 않습니다.
  `cad`는 기본으로 사용 통계를 보내고(`DO_NOT_TRACK=1`), Windows 11은 Smart App Control을 꺼야 합니다.
- **검증.** `npm test` 775 통과, 두 런처 dry-run, 스크래치 저장소에서 Claude Code 저장소 범위 설치·재실행 멱등·
  `--list`·제거, 격리된 uv 도구 폴더에서 `cad` 0.11.24 설치.
- **미검증.** Codex·Copilot·Antigravity 실설치, 전역 범위 설치, `cad`의 첫 모델 빌드(커널 약 620MB), macOS·Linux.

## Agent Reach (2026-12-09, 2.35.0)

- **`skill.agent-reach`.** `Panniantong/Agent-Reach`(MIT)의 `agent-reach` 스킬. X·Reddit·YouTube(자막)·GitHub·
  Bilibili·小红书·V2EX 등을 읽기 전용으로 검색·열람합니다. 스킬이 CLI를 부르므로 PATH에 `agent-reach`가 없으면
  상류 릴리스 zip을 `uv tool install`로 함께 깝니다(PyPI의 동명 패키지는 다른 프로젝트라 쓰지 않음). 기본 채널
  도구를 깔고 스킬을 각 AI 전역 폴더에 링크하는 `agent-reach setup`은 돌리지 않습니다. 제거는 스킬만 지우며
  CLI는 `uv tool uninstall agent-reach`로 지웁니다.
- **Game-Anything 안내.** `HKUDS/Game-Anything`은 스킬이 작업 폴더의 `ga` CLI와 패키지 템플릿에 의존해
  설치기 항목 대신 "따로 설치하는 앱" 표에 설치 방법만 적었습니다.
- **검증.** `npm test` 774 통과, 두 런처 dry-run, 스크래치 저장소에서 설치·재실행 멱등·`--list`·제거, 격리된
  uv 도구 폴더에서 릴리스 zip 설치·`version`·`upgrade`.
- **미검증.** 새 릴리스가 나왔을 때 `uv tool upgrade`가 따라가는지, 전역 범위 설치, macOS·Linux 설치.

## OpenGame·Sculta·AutoClip (2026-12-08, 2.34.0)

- **`skill.opengame`.** `nexu-io/opengame`(Apache-2.0)의 경량 `skills` 브랜치에서 진입 스킬 `opengame`만
  공유 `.agents/skills`에 복사합니다(훅 없음). 브라우저 게임 제작에 필요한 앱(main clone·`npm ci`·Studio 빌드·
  `mcp.ts` stdio MCP 등록, Node 22.18+·Git LFS·Chrome·FFmpeg)은 설치하지 않고 스킬이 에이전트에게 안내합니다.
  같은 브랜치의 `opendesign`·`openmotion-game`·`openmotion-media`는 넣지 않습니다.
- **`mcp.sculta`.** `wrong-nebula/sculta`(옛 이름 `forma`, GPL-3.0)의 헤드리스 3D 모델링 엔진을
  `npx -y -p sculta-3d sculta-mcp`(stdio, Node 18+)로 등록합니다. WASM이라 다른 런타임·네트워크 호출이 없습니다.
  파일 접근은 기본으로 제한이 없어 `--root`나 `SCULTA_MCP_ROOT`로 묶어야 합니다.
- **`mcp.autoclip`·`skill.autoclip`.** `zhouxiaoka/autoclip`(MIT)의 공식 MCP 서버 `uvx autoclip-mcp`
  (Python 3.11+, uv·`ffmpeg` 필요)와 사용 스킬 `autoclip`입니다. 상류 플러그인 대신 둘을 따로 넣어 모든 CLI에서
  씁니다. PyPI 판은 PostHog·Sentry 키가 없어 아무것도 보내지 않습니다. `template-cloner`·`product-board`는
  설치하지 않습니다.
- **검증.** `npm test` 774 통과, 두 런처 dry-run, 스크래치 저장소에서 항목마다 설치·재실행 멱등·`--list`·제거.
  `sculta-mcp`(도구 4개)와 `autoclip-mcp`(도구 21개)는 `tools/list`로 응답을 확인했습니다.
- **미검증.** 전역 범위 설치, OpenGame 앱 설치·연결, 실제 모델링·클리핑 작업, macOS·Linux 설치.

## Extract Taste (2026-12-08, 2.33.0)

- **`skill.extract-taste`.** `ibelick/skills`(MIT)의 `extract-taste`. 웹사이트·이미지·영상·앱 같은 시각
  참고 자료의 팔레트·글꼴·타입 스케일·대표 장면·핵심 요소를 실제 코드로 다시 만든 캔버스를 `taste/<출처>/`에
  씁니다. 스킬 하나만 공유 `.agents/skills`에 복사합니다(훅 없음, 약 95KB). 같은 저장소의 다른 스킬 13개와
  플러그인 파일은 설치하지 않습니다. 측정 스크립트용 Chrome·Edge·Chromium과 영상용 ffmpeg는 설치하지 않습니다.
- **검증.** `npm test` 774 통과, 두 런처 dry-run, 스크래치 저장소에서 설치·`--list`·제거.
- **미검증.** 런처 2회 실행 멱등성, 스킬로 실제 사이트 측정, macOS·Linux 설치.

## anidoodle (2026-12-07, 2.32.0)

- **`plugin.anidoodle`.** `alexgreensh/anidoodle`(Apache-2.0). 32개 화풍이나 3D로 스틸·드로잉 타임랩스·
  영화·설명 영상·웹 인터랙션 애니메이션을 코드로 그리고 음악도 코드로 짜는 스킬 하나를 담은 플러그인입니다.
  Claude Code(저장소·전역)와 Codex(전역)에 마켓 플러그인으로 설치합니다. 훅·MCP는 없고, Claude 마켓은
  저장소 전체(약 71MB)를 받습니다. Node 20+, 엔진의 npm install과 Chromium, ffmpeg, 선택 악기 음원 팩,
  내레이션(kokoro-tts 또는 `OPENAI_API_KEY`·`ELEVENLABS_API_KEY`), whisper.cpp는 설치하지 않습니다.
  OpenCode·Antigravity·Copilot은 상류가 스킬 폴더 복사만 안내해 배선하지 않습니다.
- **검증.** `npm test` 774 통과, 두 런처 dry-run, 스크래치 저장소에서 Claude 프로젝트 설치·재실행 멱등·제거,
  `codex plugin add`·`list`·`remove` 직접 실측.
- **미검증.** 설치기를 통한 Codex 전역 설치, 엔진 렌더·내레이션, macOS·Linux 설치.

## pixelcore·Animated Documentary (2026-12-06, 2.31.0)

- **`skill.pixelcore`.** `xikhar/pixelcore`(MIT). 의존성 없는 WebGL2 엔진으로 빛과 층, 움직임이 있는
  픽셀 아트 장면·게임·루프·포스터·UI·캐릭터를 만듭니다. 스크립트에 Node 22+와 Chrome·Chromium이
  필요하고(ffmpeg는 MP4·GIF용 선택) 설치기는 이들을 깔지 않습니다. 스킬 폴더는 갤러리 포함 약 16MB입니다.
- **`skill.animated-documentary`.** `generalizingai/claude-animated-documentary-skill`(MIT). Remotion
  코드로 3~12분짜리 실화 만화 다큐멘터리를 만듭니다. 처음 쓸 때 스킬이 Remotion 스타터를 작업 폴더로
  복사해 `npm install`하고(Node 18+), 내레이션은 Python 3과 유료 ElevenLabs API(`ELEVENLABS_API_KEY`),
  믹스는 ffmpeg를 씁니다. 설치기는 이들을 깔지 않습니다. 규모가 큰 회사는 Remotion 회사 라이선스가
  필요합니다.
- **검증.** `npm test` 774 통과, 두 런처 dry-run, 스크래치 저장소에서 두 항목 설치·재실행 멱등·제거.
- **미검증.** pixelcore `selftest.mjs`와 렌더, Animated Documentary 스타터 설치·Remotion 렌더·ElevenLabs
  내레이션, macOS·Linux 설치.

## 영상 스킬 9종·Floorplan (2026-12-03, 2.30.0)

- **영상 스킬 9종.** `MoneyMasteryHub/free-claude-video-skills`의 `skill.clipper-free`·`skill.footage-editor`·
  `skill.complete-history`·`skill.entire-history`·`skill.finance-documentary`·`skill.heist-dark-history`·
  `skill.orbit-space`·`skill.engineering-failures`·`skill.sleepy-story`. 상류는 스킬을 zip으로만 배포하고
  SKILL.md description이 잘못된 YAML이라, 새 `zipSkillAdd`가 설치할 때 zip을 받아 풀고 description을 감싼 뒤
  로컬 폴더를 add합니다(저장소 범위에서는 임시 경로를 `skills-lock.json`에서 지움). 상류에 LICENSE가 없고
  자기 영상 제작만 허용되며 재업로드·판매는 금지됩니다 — 설치기는 사본을 담지 않습니다. 각 스킬의 setup은
  스킬이 처음 쓸 때 돌립니다.
- **`skill.floorplan`.** `haydenschmitty/floorplan`(MIT). 앱 코드베이스를 쉬운 말로 된 대화형 구조 지도로
  그립니다. 훅이 없고 플러그인 내용이 스킬 하나라 Claude·Codex 플러그인 대신 공유 스킬로 넣어 여섯 CLI가
  모두 봅니다.
- **검증.** `npm test` 774 통과, 두 런처 dry-run, 스크래치 저장소에서 footage-editor·engineering-failures·
  floorplan 설치·재실행 멱등·제거.
- **미검증.** 나머지 영상 스킬 7종의 설치기 경유 설치(zip을 직접 풀어 `skills add --list`로 9종 인식만 확인),
  macOS·Linux 압축 해제, 스킬 setup·렌더와 Floorplan 지도 생성.

## PM Skills (2026-12-02, 2.29.0)

- **`plugin.pm-skills`.** `phuryn/pm-skills`(MIT). PM 스킬 69종과 워크플로 명령 37개를 마켓
  플러그인 8개로 Claude Code(저장소·전역)와 Codex(전역)에 설치합니다. Codex는 플러그인이 명령을
  노출하지 않아 스킬만 씁니다. 옮겨 간 `pm-ai-shipping` 껍데기는 넣지 않습니다. OpenCode·Antigravity·
  Copilot은 상류가 수동 복사만 안내하고 공유 디렉터리에서 `code-review` 같은 이름이 부딪혀 배선하지 않습니다.
- **검증.** `npm test` 773 통과, 두 런처 dry-run, 스크래치 저장소에서 Claude Code 저장소 범위
  설치·재실행 멱등·제거, 마켓에서 `codex plugin add`/`remove`와 감지가 읽는 플러그인 id 확인.
- **미검증.** 설치기를 통한 Claude Code 전역 설치, macOS·Linux.

## Fast Anything (2026-11-30, 2.28.0)

- **`skill.fast-anything`.** `EL4CTEO/fast-anything`(MIT). 앱을 프로파일해 느린 함수만 Rust로
  이식하고 기록한 실제 호출로 대조합니다. PATH에 없으면 `npm install -g @el4cteo/fast-anything`을
  함께 실행합니다. Rust 툴체인(1.85+)·앱 런타임·C/C++ 컴파일러·MCP 서버·상류 플러그인은 설치하지 않습니다.
- **검증.** `npm test` 773 통과, 두 런처 dry-run과 두 번 실행 멱등, 스크래치 저장소에서
  설치·재실행 멱등·제거, Windows에서 CLI 0.9.0으로 Python 예제의 scan·port·verify·enable·disable.
- **미검증.** 전역 실제 설치, macOS·Linux 설치, Python 외 언어, `go --agent`.

## 모션 그래픽 스킬 4종 (2026-11-29, 2.27.0)

- **`skill.animate`.** `cth9191/animate`(MIT). canvas 기반 절차적 단편 영상, 스타일 7종.
  Playwright·ffmpeg·faster-whisper(영어로 고정)·NumPy는 설치하지 않습니다.
- **`skill.claude-animation`.** `buildwithhanif/claude-animation-skill`(MIT). 손그림 2D 애니메이션.
  ffmpeg와 `@napi-rs/canvas`(스킬 폴더에서 `npm install`)는 설치하지 않습니다.
- **`skill.data-story-charts`·`skill.system-diagram-animation`.** `PHANTOMTONYT/motion-design-skills`
  (MIT)의 다섯 스킬 중 둘. Node 22+와 ffmpeg는 설치하지 않으며, 쓸 때 hyperframes·GSAP·Google Fonts를
  받습니다.
- **검증.** `npm test` 773 통과, 두 런처 dry-run과 두 번 실행 멱등, 스크래치 저장소에서 4종
  설치·재실행 멱등·제거, `animate`의 cut-paper 데모 빌드.
- **미검증.** MP4 렌더, 전역 실제 설치, macOS·Linux 설치.

## Blender Skills·주의 문구 강조 (2026-11-29, 2.26.0)

- **`skill.blender-skills`.** `mromidev/claude-blender-skills`(MIT). Blender 영상을 기획·제작·렌더하는
  스킬 3종(blender-film·blender-forest·blender-car-film). Blender·Python 패키지·ffmpeg·Shakify
  애드온·장면 에셋은 설치하지 않습니다. 저장소 범위 전용.
- **주의 문구 강조.** `item.<id>.caution` 문구가 있는 항목은 상세 패널에서 설명보다 먼저 빨간 굵은
  글씨로 보여 줍니다(색이 꺼진 화면은 `!` 표시). 첫 적용은 Blender Skills로, 브리지가
  `127.0.0.1:9876`으로 온 Python을 인증 없이 실행하고 `mcp.blender`와 포트가 같다는 내용입니다.
- **검증.** `npm test` 773 통과, 두 런처 dry-run, Blender Skills의 스크래치 저장소 설치·재실행
  멱등·`--list`·제거 확인.
- **미검증.** Blender에서 스크립트 실행과 렌더, macOS·Linux 설치.

## earshot·MotionSites·SkillSpector·Rust Anything (2026-11-29, 2.25.0)

- **`skill.earshot`.** `Leonxlnx/earshot`(MIT). 효과음을 코드로 렌더하고 소리를 듣는 스킬 2종.
  PATH에 `earshot`이 없으면 `uv tool install`로 git에서 함께 깝니다. `[listen]` 추가 의존성과
  ffmpeg는 설치하지 않습니다. 저장소 범위 전용.
- **`skill.motionsites`.** `Motionsites-AI/claude-skill`. MotionSites의 실제 디자인을 고쳐 랜딩
  페이지를 만듭니다. 지침·스크립트는 MIT, 예시·미디어는 © MotionSites로 모음 재배포가 금지되어
  설치할 때 상류에서 받습니다. Playwright와 유료 MotionSites MCP는 설치하지 않습니다.
- **`skill.skillspector`.** `NVIDIA/SkillSpector`(Apache-2.0), 스킬 이름 skill-inspector. 스킬을
  설치해도 안전한지 검사합니다. PATH에 `skillspector`가 없으면 `uv tool install --python 3.13`으로
  git에서 함께 깝니다. `--no-llm`에서도 의존성 검사가 OSV.dev를 조회합니다.
- **`skill.rust-anything`.** `erkamyaman/rust-anything`(MIT 또는 Apache-2.0). 원본 동작을 기록해
  대조하면서 한 단위씩 Rust로 이식합니다. PATH에 없으면 `npm install -g rust-anything`을 함께
  실행합니다. Rust 툴체인(cargo 1.97+)·C 컴파일러·언어 런타임 설치와 MCP 등록은 하지 않습니다.
- **검증.** `npm test` 772 통과, 두 런처 dry-run. MotionSites·SkillSpector·Rust Anything의 스크래치
  저장소 설치·재실행 멱등·제거, Windows에서 SkillSpector 정적 스캔과 Rust Anything
  `analyze`·`doctor` 실행.
- **미검증.** Rust Anything의 실제 이식, SkillSpector LLM 분석, 전역 범위 설치, macOS·Linux.
  earshot은 이번 릴리스에서 다시 설치해 보지 않았습니다.

## Security Audit·상류 기록 정정 (2026-11-27, 2.24.0)

- **`skill.security-audit`.** `cloudflare/security-audit-skill`(MIT). 보안 질문과 부분 리뷰에
  답하고, 전체 감사·펜테스트·보고서를 요청할 때만 6단계 감사를 돌려 결과를 저장소 밖에 씁니다.
  검증 스크립트는 Node 표준 라이브러리만 씁니다. 훅·API 키·외부 네트워크 호출 없음.
- **상류 기록 정정.** archify는 Apache-2.0(상류 커밋 82c7e0f 이전 기여분은 MIT), hallmark에는
  study 동사가 없고 테마는 50종, hyperframes 번들의 스킬은 21종이 아니라 9종입니다.
- **검증.** `npm test` 772 통과, 두 런처 dry-run, Security Audit의 스크래치 저장소 설치·재실행
  멱등·`--list`·제거 확인.
- **미검증.** 스킬로 실제 보안 감사 실행.

## Agency Agents·Sprite Stacking·사용 예시 (2026-11-27, 2.23.0)

- **`plugin.agency-agents`.** `msitarzewski/agency-agents`(MIT): 분과 18개의 Claude Code
  서브에이전트 283개. 상류에 `SKILL.md`·플러그인 매니페스트가 없어 `.agents/agency-agents`에
  clone하고 `divisions.json`의 분과마다 `.claude/agents/agency-agents/<분과>`로 링크합니다
  (Windows는 Junction). 두 경로는 `.gitignore`에 넣습니다. `integrations/`는 Backend
  Architect를 두 번 등록해 링크하지 않습니다. 저장소 범위·Claude Code 전용. 설명 283개가 모두
  Claude의 에이전트 목록에 올라가 문맥을 씁니다.
- **`skill.sprite-stacking`.** `danielwh2/sprite-stacking`(MIT). 4면 정사영 그림을 슬라이스
  띠로 깎아 돌려 볼 수 있는 가짜 3D 픽셀 아트를 웹 Canvas·Godot·Unity·Phaser용으로 렌더합니다
  (단독 `viewer.html`). 슬라이서 스크립트용 Python 3 + Pillow·NumPy는 설치하지 않습니다.
- **상세 패널 사용 예시.** 스킬·플러그인 항목 68개마다 기능 소개 한 줄과 처음 써 볼 예시 세 개가
  끝에 붙습니다(ko·en). 스킬·명령 이름은 상류 `SKILL.md`·`commands/`에서 확인했습니다.
- **검증.** `npm test` 772 통과, 두 런처 dry-run, 두 항목의 스크래치 저장소 설치·재실행 멱등·
  갱신·제거 확인. 새 Claude Code 세션이 분과 링크로 Agency 에이전트를 인식함.
- **미검증.** 스킬로 실제 슬라이스 깎기·렌더, Agency 에이전트 전역 범위(제공하지 않음).

## Inkworks (2026-11-26, 2.22.0)

- **`skill.inkworks`.** `Moh4696/inkworks-skill`(MIT). 엔진·펌프·자물쇠 같은 기계의 작동 원리를
  흰 제도 도면 위 잉크 외곽선 3D 부품과 번호 풍선으로 보여 주는 대화형 three.js 페이지(멈춤·단계·
  회전)로 만들고, 60fps 설명 영상과 합성 소리까지 뽑습니다. three.js는 동봉됩니다. 정적 서버용
  Python 3과 도구용 playwright(+ `playwright install webkit`)·ffmpeg·numpy·scipy는 설치하지
  않습니다. 상류 플러그인 매니페스트·`install.sh`·`examples/` 이미지는 넣지 않습니다.
- **검증.** `npm test` 771 통과, 두 런처 dry-run, 스크래치 저장소 설치·재실행 멱등·제거 확인.
- **미검증.** 스킬로 페이지 생성·영상 녹화.

## Animated Shorts 기록 보강 (2026-11-26, 2.21.1)

- **`skill.animated-shorts`.** 동작은 그대로이고 기록만 보강했습니다. 상류 커밋 e3b817b 기준으로
  저장소 루트가 스킬이라 약 36MB가 복사되며, 그중 약 18MB(`references/frames`·`sheets`)는 상류가
  MIT 범위 밖의 “스타일 연구용”이라 밝힌 제3자 채널 영상 프레임입니다. 템플릿은 그대로
  실행되지 않는 예제이고, Remotion과 `@remotion/three`·`three`·`postprocessing`, Python 3
  (numpy·scipy·Pillow), ffmpeg, 내레이션용 TTS는 설치하지 않습니다.
- **검증.** `npm test` 771 통과, 두 런처 dry-run.

## Blueprint·Open Code Review (2026-11-26, 2.21.0)

- **`skill.blueprint`.** `nyxera0x/blueprint`(MIT). 평면도·펜 스케치·참고 이미지를 Blender
  장면 스크립트로 옮겨 실사 3D 주택과 부품이 쌓여 지어지는 영상을 만듭니다. Blender 4.2+(GPU
  권장)·Python 3과 pillow(평면도 판독은 opencv-python·numpy)·ffmpeg는 설치하지 않습니다. CC0
  재질은 Poly Haven에서 받고, 음악은 `ELEVENLABS_API_KEY`가 있을 때만 ElevenLabs를 씁니다.
  저장소 루트가 스킬이라 README GIF를 포함해 약 25MB가 복사됩니다.
- **`skill.open-code-review`.** `alibaba/open-code-review`(Apache-2.0). AI 코드 리뷰 스킬
  2종 — `open-code-review`(네이티브: OCR에 설정한 LLM 공급자가 리뷰)와
  `open-code-review-delegate`(현재 에이전트 모델이 리뷰, API 키 불필요). PATH에 `ocr`이 없으면
  `npm i -g @alibaba-group/open-code-review`를 함께 실행하고 제거는 CLI를 남깁니다. Git 2.41+
  필요, PR 모드의 Python 3·인증된 `gh`는 설치하지 않습니다. 저장소 범위 전용입니다.
- **검증.** `npm test` 771 통과, 두 런처 dry-run, 두 항목 모두 스크래치 저장소 설치·재실행
  멱등·제거 확인(`ocr` v1.14.4 설치와 `ocr review --preview` 동작 확인).
- **미검증.** Blender 렌더링 실행, OCR 네이티브 모드 리뷰(공급자 설정 필요), 각 CLI 안에서 스킬 동작.

## Grim Prompter·CozyClay·Papercraft (2026-11-25, 2.20.0)

- **`skill.grim-prompter`.** `jmanico/grim-prompter`(MIT). 저장소를 읽기 전용으로 살펴 근거가
  달린 위협 모델을 `threat-model/`에 씁니다. 스킬이 라이브러리 루트를 실제 경로 두 단계 위에서
  찾으므로 저장소를 `.agents/grim-prompter`에 clone하고 `.agents/skills/threat-model`을 링크합니다
  (Windows는 Junction). 두 경로는 `.gitignore`에 넣고, 저장소 범위 전용입니다.
- **`mcp.cozyclay`.** `HaD0Yun/CozyClay`(AGPL-3.0). 상류 `INSTALL_FOR_AGENTS.md`대로
  `npx -y cozyclay mcp`(Node 22.19+)를 MCP 서버로 등록합니다. 화면 조작은 사용자가 스튜디오
  (`npx -y cozyclay`)와 Chromium 탭을 띄워야 하고, 둘이 포트 5184를 다투면
  `COZYCLAY_LIVE_PORT`로 나눕니다. 익명 사용 통계는 `COZYCLAY_TELEMETRY=0`으로 끕니다.
- **`skill.papercraft`.** `xikhar/papercraft`(MIT). 팝업북 종이 공예 스타일로 게임·장면·웹
  페이지·영상을 만듭니다. three.js는 CDN에서 받고, 보조 스크립트용 Python 3·numpy·Pillow
  (캡처는 Playwright, 측정은 ffmpeg)는 설치하지 않습니다.
- **검증.** `npm test` 771 통과, 두 런처 dry-run, 세 항목 모두 스크래치 저장소 설치·재실행
  멱등·제거 확인(grim-prompter는 링크 실제 경로 두 단계 위에 `runbook.md` 확인).
- **미검증.** CozyClay MCP 서버 실제 기동, 각 CLI 안에서 스킬 동작.

## 모션 원칙·rea-video·Hypit 스킬 (2026-11-24, 2.19.0)

- **`skill.design-motion-principles`.** `kylezantos/design-motion-principles`(MIT). UI 모션을
  만드는 Create와 기존 애니메이션을 점검하는 Audit(HTML 보고서) 두 모드. Markdown뿐이고 스크립트·
  외부 API가 없습니다.
- **`skill.rea-video`.** `JuneYaooo/rea-video`(Apache-2.0). 영상을 샷 단위로 역분석해 재현
  방법을 냅니다. PATH에 `rea-video`가 없으면
  `uv tool install --python 3.13 "rea-video[ocr] @ git+https://github.com/JuneYaooo/rea-video"`를
  함께 실행합니다(PyPI에 없음, 3.13은 OCR 의존성의 opencv 충돌을 피하려는 고정). ffmpeg는
  설치하지 않습니다. 첫 분석 때 음원 분리 모델 약 216MB를 받고, VLM을 켜면 영상 조각이 외부
  서비스로 전송됩니다.
- **`skill.hypit`.** `hypit-ai/hypit`(수정된 Apache-2.0: 멀티테넌트 서비스·유료 재배포는 상용
  라이선스). 상류 설치대로 스킬만 복사하고 실행 파일 `@hypit/hypit`(npm, Node 22.15+)과 HypiHub
  계정·모델 키는 스킬이 첫 사용 때 준비를 돕습니다.
- **수정.** `uvToolApp` 갱신이 `@ git+…` 출처가 붙은 패키지 이름을 `uv tool upgrade`에 그대로
  넘기던 것을 도구 이름만 넘기도록 고쳤습니다.
- **검증.** `npm test` 771 통과, 두 런처 dry-run, 세 항목 모두 스크래치 저장소 설치·재실행
  멱등·제거 확인(rea-video는 PATH에 가짜 CLI를 두고).
- **미검증.** rea-video CLI의 실제 uv 설치, Hypit 실행 파일 준비, 각 CLI 안에서 스킬 동작.

## LinkedIn Agent 스킬 (2026-11-22, 2.18.0)

- **`skill.linkedin-agent`.** `Jakeschincariol/linkedin-agent-skill`(MIT)의 스킬 11종
  (li-post·li-comment·li-reply·li-dm·li-inbox·li-human·li-audit·li-carousel·li-plan·
  li-profile·li-repurpose)을 공유 `.agents/skills`에 설치합니다. 여러 스킬 묶음이라
  저장소 범위 전용입니다. 외부 API·브라우저 자동화가 없고 게시·발송은 사용자가 직접
  합니다. `li-human`의 스크립트는 Python 표준 라이브러리만 씁니다.
- **검증.** `npm test` 770 통과, 두 런처 dry-run, 스크래치 저장소 설치·재실행
  멱등·제거 확인.
- **미검증.** 각 CLI 안에서 스킬 실제 동작.

## skill.korean-prose 제거 (2026-11-21, 2.17.1)

- **`skill.korean-prose`를 카탈로그에서 뺌.** 2.16.0의 설명은 "키 없이도 규약만으로
  동작한다"고 했지만, 상류 SKILL.md는 번역·작성을 `scripts/prose.ts`(OpenRouter·Gemini API
  키 또는 로그인된 `agy`)로 하라고 하고 준비가 안 되면 작업을 멈추라고 합니다. 외부 LLM
  없이는 쓸 수 없어 뺍니다. 키 없이 한국어를 다듬으려면 `skill.stop-slop-ko`나
  `skill.im-not-ai`를 쓰세요.
- **이미 설치했다면** 설치기는 더 이상 이 스킬을 알지 못하므로 직접 지우세요:
  `npx -y skills@latest remove korean-prose --agent universal --yes`(저장소) 또는
  `-g`(전역).
- **검증.** `npm test` 770 통과.

## SkillEvaluator·Manim 스킬과 Blender MCP (2026-11-21, 2.17.0)

- **`skill.skillevaluator`.** `NVIDIA/SkillEvaluator`의 스킬. PATH에 `skillevaluator`가
  없으면 `uv tool install --python 3.13 skillevaluator`도 실행하고, 제거는 CLI를 남김.
  Tier 2·3 추가 의존성·스캐너·Docker·LLM 키는 설치하지 않음.
- **`skill.manim`.** `adithya-s-k/manim_skill`의 스킬 3종(manim-composer·
  manimce-best-practices·manimgl-best-practices), 저장소 범위 전용. manim·ffmpeg·LaTeX는
  설치하지 않음.
- **`mcp.blender`.** `ahujasid/blender-mcp`를 `uvx mcp-for-blender`(stdio)로 등록. Blender
  애드온(`uvx mcp-for-blender install-addon`)은 저장소 밖을 고치므로 설치하지 않음. 상류는
  기본으로 익명 사용 기록을 보내며 `DISABLE_TELEMETRY=true`로 끔.
- **`uvToolApp`에 `python` 옵션.** 패키지의 `requires-python` 범위가 좁을 때 `--python`으로
  고정해 uv 기본 파이썬이 범위 밖이어도 설치가 실패하지 않게 함.
- **검증.** `npm test` 770 통과, 두 런처 dry-run, 스크래치 저장소에서 세 항목
  설치·재실행·제거 확인(skillevaluator CLI는 PATH에 가짜로 두고, uv 설치 명령은 임시
  `UV_TOOL_DIR`에서 따로 실행). 미검증: Blender MCP 서버 기동, 실제 렌더, 전역 범위.

## 한국어 문체 스킬 둘 (2026-11-20, 2.16.0)

- **새 스킬.** `skill.stop-slop-ko`(`leeandev/stop-slop-ko`의 스킬 3종 stop-slop-ko·
  stakeholder-brief·jasoseo, 저장소 범위 전용. 문서 요청에 스킬을 붙이는 상류 훅은
  Claude 플러그인 전용이라 들어오지 않음), `skill.korean-prose`(`JellyBrick/korean-prose-skill`.
  `scripts/prose.ts`는 `OPENROUTER_API_KEY`·`GEMINI_API_KEY`로 외부 LLM을 부르고
  Node 22.6+가 필요함).
- **항목 검토 체크리스트.** `AGENTS.md`에 상류를 카탈로그에 넣기 전 LICENSE·
  `scripts/` import·`hooks.json`·`skills add --list`를 확인하는 절차를 추가.
  `seulkikaang/writing-deslop`은 라이선스가 없어 넣지 않았습니다.
- **검증.** `npm test` 769 통과, 두 런처 dry-run, 스크래치 저장소에서 두 항목
  설치·재실행·제거 확인. 미검증: `korean-prose` 전역 범위, `prose.ts` 실행(API 키 없음).

## 스킬 다섯 개와 제거 수정 둘 (2026-11-18, 2.15.0)

- **새 스킬.** `skill.pstack`(`backnotprop/pstack` 미러의 스킬 58종 전부, 진입점
  `poteto-mode`), `skill.astryx`(Meta 디자인 시스템. `astryx`가 없으면
  `npm i -g @astryxdesign/cli`도 실행하고, 제거는 CLI를 남김),
  `skill.be-ambitious`, `skill.stitch-skills`(`google-labs-code/stitch-skills`의
  스킬 16종 전부. Stitch MCP 서버는 설치하지 않음), `skill.video-use`
  (`browser-use/video-use`. ffmpeg·파이썬 의존성·ElevenLabs 키는 설치하지 않음).
- **`skill.pstack`과 `skill.unslop`은 배타.** 둘 다 같은 `.agents/skills` 폴더에
  `unslop`이라는 스킬을 넣습니다. pstack이 깔려 있으면 `skill.unslop`은 더 이상
  설치됨으로 읽히지 않습니다.
- **제거를 설치보다 먼저 실행.** 배타 항목끼리 갈아탈 때 새 항목을 먼저 설치하고
  옛 항목의 제거가 같은 이름의 스킬을 지워 방금 설치한 것까지 사라졌습니다.
- **`stitch::x` 같은 이름의 스킬도 완전히 제거.** 레지스트리는 이를 `stitch-x` 폴더에
  저장하는데, 제거가 이 이름을 건너뛰어 폴더는 남기고 `skills-lock.json`만 지웠습니다.
  이제 `SKILL.md`의 이름으로 찾아 지웁니다.
- **검증.** `npm test` 769 통과, 두 런처 dry-run, 새 항목마다 스크래치 저장소에서
  설치·재실행·제거 확인(astryx CLI는 PATH에 가짜로 두어 실제 전역 `npm i -g`는 돌리지
  않음). 미검증: 각 CLI 안에서의 스킬 동작(OpenCode는 `stitch::` 스킬 8개를 못 읽을 수
  있음), 전역 범위.

## --update와 첫 화면 업데이트 메뉴 (2026-11-17, 2.14.0)

- **`--update`**(`node install.mjs --update` 또는 런처): 설치된 항목을 최신으로 올리고
  끝난다. 이미 설치된 항목의 update 단계만 돌린다. `--global`은 사용자 범위,
  `--print`는 명령 출력이다. `--list`·`--set`과는 함께 쓸 수 없다. 그냥 다시
  돌리면 여전히 아무것도 하지 않는다.
- **첫 화면 "설치된 항목 업데이트" 행.** Enter를 누르면 검토 화면, 적용, 결과 보고
  순으로 진행한다. 갱신할 항목이 없으면 안내 한 줄만 띄운다.
- **종류별 갱신 방식.** 스킬: `skills add` 재실행. Claude Code·Copilot CLI 플러그인:
  `marketplace update` 뒤 `plugin update`. Codex 플러그인: `marketplace upgrade` 뒤
  `plugin add`(Codex에는 `plugin update`가 없다). 보조 앱: 이미 PATH에 있을 때만
  `npm install -g <pkg>@latest` 또는 `uv tool upgrade`.
- **설치 시점 최신.** 플러그인 설치 전에 마켓 스냅샷을 먼저 갱신한다. `mcp.graft`는
  `@nanonets/graft@latest`로 고정한다.
- **`--update`가 건너뛰는 것:** 원격 MCP와 `@latest` npx MCP(이미 최신),
  Antigravity·OpenCode 플러그인, 자체 상류 설치기를 쓰는 항목(gstack·gsd·claude-mem·
  ego-lite·설정 파일).
- **검증.** `npm test` 768개 통과, 두 런처 dry run, 임시 저장소에서 설치 후
  `--update`. 미검증: `claude`·`copilot` `plugin update` 실제 실행, 전역 범위,
  npm·uv 보조 앱 갱신.

## modern-web-guidance 스킬 (2026-11-17, 2.13.0)

- **`skill.modern-web-guidance`**(`GoogleChrome/modern-web-guidance`, Apache-2.0):
  에이전트가 HTML·CSS·클라이언트 JS를 쓰기 전에 `npx -y modern-web-guidance@latest
  search`·`retrieve`로 최신 웹 플랫폼 모범 사례를 가져오게 한다. 이 스킬만 복사하고
  저장소의 둘째 스킬 `chrome-extensions`는 복사하지 않는다. 쓸 때 Node.js 22+와
  네트워크가 필요하다. "작업 방식" 그룹이다. 소스 저장소 `modern-web-guidance-src`는
  빌드 원본이라 skills CLI 대상이 아니다.
- **검증.** 임시 저장소에서 설치와 두 번째 실행, `npm test` 762개 통과, 두 런처
  dry run. 미검증: 전역 범위, 스킬의 search 실제 실행.

## 영상 편집 스킬, claude-code-setup, Claude 전용 표지 (2026-11-16, 2.12.0)

- **`skill.ffmpeg-skill`**(`kajisho5/ffmpeg-skill`, MIT): 로컬 FFmpeg로 자르기·잇기·
  자막·라우드니스·플랫폼 내보내기. 파이썬 표준 라이브러리만 쓴다. FFmpeg 6.1+와
  Python 3.10+를 먼저 깔아야 한다. 상류 저장소 전체가 복사되므로 상류 `.claude/`
  개발용 파일(`SKILL.md`·자산 22개)이 `.agents/skills/ffmpeg-skill` 안에 함께 들어온다.
- **`skill.ghost-editor`**(`kurbaitaev/ghost-editor`, MIT): 말하는 얼굴 휴대폰 영상을
  세로 릴스로. **`skill.claude-shorts`**(`agricidaniel/claude-shorts`, MIT, 스킬 이름은
  `shorts`): 긴 영상에서 쇼츠 클립을 뽑고 Remotion 자막을 입힌다. 런타임 의존성
  (ffmpeg·Whisper·OpenCV·PyTorch, 상류 `setup.sh`, 효과음 라이브러리)은 이 도구가
  깔지 않는다.
- **`plugin.claude-code-setup`**(`claude-code-setup@claude-plugins-official`,
  Anthropic): 읽기 전용 `claude-automation-recommender` 스킬이 Claude Code 훅·
  서브에이전트·스킬·MCP 서버·슬래시 명령을 추천한다. Claude Code 전용.
- **`Claude 전용` 표지.** 항목이 `claudeOnly: true`를 적으면 목록과 `--list`에서
  `CLI n/N` 대신 `Claude 전용`이 찍힌다. 위 세 항목에 적용했다(상류가 Claude Code
  스킬이라 밝힘). 기존 항목은 다시 확인하지 않았다. 표지가 붙은 공유 스킬도
  `.agents/skills`에는 깔린다.
- **분류 변경.** 새 그룹 "영상 편집 · 쇼츠"에 `ffmpeg-skill`·`ghost-editor`·
  `claude-shorts`를 두고, "모션 그래픽 · 영상"은 "모션 그래픽 · 애니메이션"으로
  바꿨다. `claude-code-setup`은 "작업 방식"이다.
- **추가하지 않음.** `motion-graphics-skills`는 All Rights Reserved 라이선스가 복사를
  금지한다(Windows에서는 파일명의 `:` 때문에 clone도 안 된다). `OpenMontage`는 스킬이
  아니라 AGPL-3.0 영상 제작 시스템이다(기존 항목과 겹치고 자체 파이프라인에 기대는
  스킬 93개).
- **검증.** 스킬 셋과 플러그인을 임시 저장소에서 설치 → 재실행 → 감지 → 제거했고
  `npm test` 762개가 통과했다. 미확인: 전역 범위, 실제 영상 작업, 런처 두 번 실행.

## claude-mem, 프로젝트 문서, Code Mode (2026-11-16, 2.11.0)

- **`plugin.claude-mem`.** `thedotmack/claude-mem` 영속 기억 플러그인. 전역 범위
  전용이고 claude·codex·opencode·copilot을 지원한다. 설치·제거는
  `npx claude-mem@latest`를 거친다. Antigravity와 VS Code는 배선하지 않았다.
  Docker(Linux)에서 실측했다. Windows 설치기는 실제 사용자 Path를 고치므로 돌리지
  않았다.
- **분류 변경.** 새 그룹: 기억, 글쓰기, 제어. 기억·핸드오프 항목은 기억으로,
  `eli5`·`i-have-adhd`·`im-not-ai`는 글쓰기로, 브라우저·데스크톱 제어 항목은 제어로
  옮겼다. "서비스"는 "외부 서비스 · 도구"가 되었다.
- **프로젝트 문서 여섯 개.** 부트스트랩이 `README.md`, `docs/intent.md`, `spec.md`,
  `architecture.md`, `plan.md`, `review.md`를 영어 또는 한글로 만든다. 각 문서에는
  `Status: draft` 줄, `<TBD: …>` 자리표시자, 인터뷰 가이드가 있다. `AGENTS.md`에는
  "프로젝트 문서" 절이 들어간다. 언어는 저장소마다 기록(`lang`)에 고정되고, 기록에
  없으면 영어로 본다.
- **기존 파일.** 직접 쓴 문서는 본문을 지키고 템플릿에 있는데 없는 절만 덧붙인다.
  제목은 영어·한글·동의어·제목 단계와 무관하게 같은 절로 판정해 두 번 들어가지
  않는다. 설치기의 `Status: draft|ready` 줄이 있는 문서는 건드리지 않는다.
- **인터뷰 규칙이 `AGENTS.md`에서 빠진다.** 별도 "문서 인터뷰" 절에 두고, 초안이
  하나도 남지 않으면 에이전트가 지우라고 적었다. 여섯 문서가 모두 있고 초안이 없는
  저장소에서는 부트스트랩·`update`가 그 절을 다시 넣지 않는다. 별도 스킬은 없다.
- **이슈 트래커.** `docs/plan.md`가 작업을 담는 트래커를 묻는다. 트래커를 쓰면
  계획에는 목표·마일스톤(이슈 링크)·위험만 둔다.
- **`status`가 초안을 알린다.** 여섯 문서 가운데 초안의 수와 목록을 보여 준다.
  알리기만 하며 CI와 다른 파일은 건드리지 않는다.
- **Code Mode 기본 켜짐.** `.claude/settings.json`에
  `env.CLAUDE_CODE_EXPERIMENTAL_CODE_MODE = "1"`을 넣는다. 프로젝트 범위라
  커밋되어 팀 전체에 적용되며, 부트스트랩은 사용자 홈에 쓰지 않는다. 기존 파일은
  내용을 지키고 이 키만 더하고, 사용자가 정한 값(`"0"` 포함)은 바꾸지 않는다.
  주석이 있거나 `env`가 객체가 아닌 파일은 경고만 하고 둔다.
- **미확인.** Code Mode의 실제 동작과 프로젝트 `env`가 거기에 닿는지. Windows와
  Antigravity의 `claude-mem`. 에이전트가 인터뷰 규칙을 따르고 절을 지우는지.

## script-to-motion 영상 스킬 추가 (2026-11-16, 2.10.0)

- **`skill.script-to-motion`.** `kstost/script-to-motion`(MIT)은 대본이나 주제로
  내레이션이 입혀진 모션그래픽 영상을 만든다(HTML/GSAP 장면, Fish Audio 목소리,
  `render.py`로 MP4). 저장소·전역 범위의 공유 스킬 항목이다. 상류는 macOS·Linux
  기준이고 Node.js·Chrome, MP4는 Python 3·ffmpeg가 필요하다.
- **우회.** 상류 `SKILL.md`의 description에 따옴표 없는 `browser: HTML…`이 있어
  잘못된 YAML이라 `skills add`가 스킬을 건너뛴다. 설치기는 저장소를 받아 그
  description만 따옴표로 감싼 로컬 복제본을 add한다. 저장소 범위에서는 임시
  경로를 설치 직후 `skills-lock.json`에서 지운다. 상류가 고치면 보정은 아무 일도
  하지 않는다.
- **검증.** 임시 저장소에서 저장소 범위 설치 → 재실행 변경 없음 → 감지 → 제거,
  잠금 파일 미잔존, `.claude/skills` 미스테이징을 실측했다. 전역 범위는 이
  머신에 설치하지 않았다.

## 핸드오프 스킬 원본 갱신을 다시 받는다 (2026-11-15, 2.9.0)

- **문제.** 설치된 스킬은 다시 골라도 변경이 없어, `rch4com/agent-handoff-manager`가
  바뀌어도 저장소 복사본이 낡은 채 남았다.
- **변경.** `skill.agent-handoff-manager`는 `skills-lock.json`의 `computedHash`와
  GitHub 기본 브랜치의 스킬 폴더를 같은 방식으로 해시해 비교한다. 다르면
  **새 버전 있음**으로 보이고, 고른 채 적용하면 **업데이트** 동작이 같은
  `skills add … --copy`를 다시 돌린다. 해제하면 지금처럼 제거한다.
- **범위.** 저장소 범위 설치만 비교한다. 오프라인·API 한도는 새 것 없음으로 본다.
- **검증.** 실제 원본으로 해시가 잠금 값과 일치함을 확인했고, 임시 저장소에서
  새 버전 있음 → 업데이트 → 설치됨 → 변경 없음 순서를 실측했다.

## billion-context 문맥 압축 플러그인 추가 (2026-11-13, 2.8.0)

- **`plugin.billion-context`.** 로컬 프록시로 문맥을 압축한다(`ranxianglei/billion-context`,
  MIT). **전역 범위 전용** — `bili` 앱이 없으면 `npm i -g billion-context`로 깔고
  `bili plugin install claude|codex|opencode`를 돌린다. 감지는 MCP 이름 `bili`,
  제거는 `bili plugin remove <클라이언트>`.
- **주의.** 사용자 지정 `ANTHROPIC_BASE_URL`과 자동 압축 끄기 때문에, 켜져 있는 동안
  Claude Code의 Remote Control 같은 계정 기능이 사라진다.
- **검증.** `--global --print`로 명령만 확인했다. 실제 설치는 이 머신의 모델
  트래픽을 프록시로 돌리므로 실측하지 않았다.

## 부트스트랩이 내용 기준으로 빠진 지침을 채운다 (2026-11-13, 2.7.0)

- **문제.** 부트스트랩은 파일이 있으면 내용을 보지 않고 보존해, 기존 `AGENTS.md`에
  템플릿 절이나 커밋 지침이 빠져 있어도 채우지 못했다.
- **내용 기준 보장.** 덮어쓰지 않고 빠진 것만 덧붙인다(`update`도 같다).
  - `AGENTS.md`: 템플릿의 `## ` 절마다(제목으로 판정).
  - `AGENTS.md`: `.gitmessage.txt`가 있으면 따르라는 지침(파일 이름을 언급하면 생략).
  - `CLAUDE.md`: 관리 블록이나 `@AGENTS.md` 줄이 없을 때만 import 블록.
  - `.codex/config.toml`: `project_doc_max_bytes`(첫 표 앞). `opencode.jsonc`: `$schema`.
- **`config.gitmessage.*`.** 지침 판정을 같은 내용 기준으로 바꿨다 — 손으로 쓴
  지침도 인정하고, 제거는 설치기가 넣은 블록만 걷는다.
- **검증.** 손으로 쓴 `AGENTS.md`(`## Rules`만)와 `.gitmessage.txt`가 있는 새 저장소에서
  sh 실행기가 빠진 절 4개와 지침을 넣고, 이어 ps1 실행기는 바꾸지 않았다.

## 커밋 템플릿을 모든 에이전트 CLI가 따른다 (2026-11-13, 2.6.0)

- **문제.** `git commit.template`은 에디터로 커밋할 때만 뜬다. 에이전트는
  `git commit -m`으로 메시지를 넘겨 `.gitmessage.txt`를 보지 않았다.
- **`config.gitmessage.*`.** 설치 때 `AGENTS.md`(Codex·OpenCode·Antigravity·Copilot·
  VS Code)에 템플릿을 따르라는 표시된 블록을 넣는다. Claude Code용 `CLAUDE.md`가
  `@AGENTS.md`를 가져오지 않으면 같은 블록을 `CLAUDE.md`에도 넣는다. 제거는 그
  블록만 걷고, 블록뿐이던 파일은 지운다.
- **기존 설치.** 블록이 없으면 일부 설치(partial)로 읽혀, 다시 적용하면 보완된다.
- **검증.** 새 저장소에서 bootstrap 뒤 `--set config.gitmessage.ko` — 재실행
  `Nothing to change.`, `claude -p`가 한국어 `<타입(<영역>)>: <주제>` 규칙을 답했다.
  Codex·OpenCode·Antigravity는 AGENTS.md 네이티브 지원에 기대며 실측하지 않았다.

## 모션 그래픽 · SNS 운영 분류 추가 (2026-11-13, 2.5.1)

- **모션 그래픽 · 영상.** `plugin.hyperframes`·`skill.remotion`·`skill.animated-shorts`·
  `skill.line-art-animation`·`skill.iart-motion`(외부 서비스에서), `skill.motion-design`
  (디자인 감각에서)을 옮겼다.
- **SNS 운영.** `skill.instagram-agent`·`skill.youtube-agent`를 옮겼다.
- TUI 소분류 순서는 … 작업 방식 · 커밋 템플릿 · 모션 그래픽 · SNS 운영 · 외부 서비스다.

## 모션·숏폼·SNS 운영 스킬 6개 추가 (2026-11-13, 2.5.0)

- **스킬 하나:** `skill.line-art-animation`(SVG 선화 애니메이션),
  `skill.animated-shorts`(cartoon-3d-short — three.js + Remotion 카툰 숏폼),
  `skill.motion-design`(LottieFiles UI 모션 원칙). 저장소·전역 범위.
- **스킬 묶음(저장소 범위 전용):** `skill.instagram-agent`(ig-* 13개),
  `skill.youtube-agent`(yt-* 11개), `skill.iart-motion`(9개).
- **iart.** `iart-ai/motion-skills`는 19개 묶음의 색인일 뿐 스킬이 없고 묶음끼리
  이름이 겹쳐, 대표 묶음 `iart-ai/motion-design-skills`만 받는다.
- **검증.** 새 Git 저장소에서 여섯 항목을 실제 설치·재실행(`Nothing to
  change.`)·제거했다.

## graphify MCP를 고르면 /graphify 스킬도 함께 고르고 Codebase Memory MCP를 뺀다 (2026-11-13, 2.4.0)

- **`mcp.graphify` → `skill.graphify`.** MCP는 `graph.json`을 읽기만 하고 그것을
  만드는 `/graphify`는 스킬이라, MCP만 고르면 쓸 수 없는 서버가 됐다. 이제
  `mcp.graphify`를 고르면(TUI 체크, `--set`) `skill.graphify`도 함께 골라진다.
  스킬은 저장소 범위 전용이라 전역 범위에서는 MCP만 깔린다. 끌 때는 각각 따로
  끈다. 항목의 `bundles` 필드가 짝을 정한다.
- **`mcp.codebase-memory` 제거.** 설치 목록에서 뺐다. 이미 등록한 서버는 각 CLI
  설정에서 직접 지운다(`claude mcp remove` 등).
- **검증.** 새 Git 저장소에서 `--set mcp.graphify` 두 번 실행 — 첫 실행이 MCP와
  스킬을 깔고, 재실행은 `Nothing to change.`였다(짝이 목록 밖으로 읽혀 제거되지
  않음).

## OpenCode 설정을 CLI 대신 파일로 직접 고친다 (2026-11-13, 2.3.3)

- **OpenCode 플러그인 설치 실패.** OpenCode 2.x(2.2.5 확인)에서
  `opencode plugin <모듈>`이 `Unknown subcommand`로 실패했다 — 새 `plugin add`는
  전역 설정에만 쓴다. 이제 `plugin` 배열에 모듈을 직접 넣고 뺀다.
- **OpenCode MCP 등록 실패.** `opencode run` 지시문은 LLM 실행이라 모델 크레딧이
  없으면 `Add credits to continue`로 실패했다. 이제 `mcp.<이름>`을 직접 쓴다.
- **방식.** 감지가 읽는 같은 설정 파일(`./opencode.jsonc`, 전역
  `~/.config/opencode/opencode.json`)을 jsonc-parser로 주석을 보존하며 고치고,
  파일이 없으면 `$schema`와 함께 만든다.
- **검증.** 새 Git 저장소에서 `mcp.graphify`·`skill.graphify`를 실제로 설치해
  `opencode mcp list`가 `graphify connected`, 재실행은 `Nothing to change.`였다.
  플러그인 경로는 단위 테스트로만 확인했다.

## graphify 실행 파일과 /graphify 스킬을 함께 설치한다 (2026-11-13, 2.3.2)

- **graphify MCP가 연결되지 않던 문제.** `mcp.graphify`는 `.mcp.json`·
  `.vscode/mcp.json`에 서버를 등록만 하고 `graphify-mcp` 실행 파일은 깔지
  않아, 세션 시작 때 `CONNECTION_CLOSED`로 끝났다. 이제 실행 파일이 PATH에
  없으면 `uv tool install "graphifyy[mcp]"`를 먼저 돌린다(uv 필요).
- **`skill.graphify`.** `/graphify` 스킬은 MCP 등록과 별개다(상류 README).
  상류 설치기 `graphify install --project --platform agents`로 공유
  `.agents/skills`에 넣고, Claude Code는 `.claude/skills` 어댑터로 본다.
  저장소 범위 전용이고, 제거는 앱을 남긴다.
- **검증.** 단위 테스트와 `--set … --dry-run`으로 단계 순서를 확인했다.
  실제 `uv tool install`과 `graphify install`은 실측하지 않았다.

## 스킬만 설치한 저장소에서 Claude Code가 스킬을 못 보던 문제를 고친다 (2026-11-13, 2.3.1)

- **Claude Code만 공유 스킬을 못 보던 문제.** Claude Code는 `.claude/skills`만
  훑는데, 그 자리에 `.agents/skills`를 잇는 Junction은 부트스트랩만 만들었다.
  부트스트랩 없이 스킬 항목만 깐 저장소에서는 다른 CLI는 스킬을 보고
  Claude만 못 봤다. 이제 저장소 범위 스킬 설치가 같은 어댑터를 직접 맞추고
  `.gitignore`에 `.claude/skills`를 넣는다. 손으로 만든 실제
  `.claude/skills`는 덮지 않고 실패로 알린다.
- **감지.** 저장소 범위 스킬은 `.claude/skills` 경로에서도 보여야 설치됨이다.
  이미 깐 저장소에서는 해당 스킬이 미설치로 보이니, 다시 골라 적용하거나
  부트스트랩을 실행한다.
- **검증.** 부트스트랩 없는 새 Git 저장소에서 unslop·html-plan을 실제로
  설치하자 Junction이 생기고, 재실행은 `Nothing to change.`, `git status`에
  `.claude/skills`가 없었다. `claude -p`가 두 스킬을 인식했다.

## agent-desktop·ego lite를 넣고 스킬이 쓰는 앱을 함께 설치한다 (2026-11-13, 2.3.0)

- **`skill.agent-desktop`.** vercel-labs/agent-desktop(Apache-2.0). 데스크톱
  앱의 접근성 트리를 JSON으로 읽어 조작하는 computer-use CLI의 스킬이다.
- **`skill.ego-lite`.** citrolabs/ego-lite(MIT)의 `ego-browser` 스킬. 사람과
  에이전트가 함께 쓰는 Chromium 브라우저 ego lite를 구동한다.
- **스킬이 구동하는 앱을 함께 설치한다.** agent-browser·agent-desktop·ego
  lite는 앱이 없으면 스킬 설치에 이어 앱도 깐다 — `npm i -g agent-browser`
  후 `agent-browser install`, `npm i -g agent-desktop`, ego lite는 Windows
  상류 설치기 실행·macOS 상류 `install.sh`(Linux 빌드 없음). 앱이 이미
  있으면 건너뛰고, 제거는 스킬만 지운다. 스킬과 앱이 둘 다 있어야
  설치됨으로 읽는다.
- **ego lite 감지.** `ego-browser`는 온보딩 뒤에야 PATH에 생겨, macOS는
  `ego lite.app` 위치를, Windows는 제거 목록의 표시 이름을 함께 본다.
- **검증.** 단위 테스트와 `--set … --dry-run`으로 예정 명령을 확인했다.
  실제 앱 설치와 macOS 경로는 실측하지 않았다.

## 설치 범위 전환이 멈춘 듯 보이던 문제를 고친다 (2026-11-12, 2.2.1)

- **범위 전환 뒤 화면이 멈춘 것처럼 보이던 문제.** 설치 범위 행에서
  Enter를 누르면 전역 설치 상태를 다시 감지하는데, `codex plugin list`
  (첫 실행 48초)·`npx skills list -g`(10초) 같은 CLI 목록 명령을 차례로
  기다려 시간이 합산됐고 그동안 화면이 갱신되지 않았다. 이제 스캔 전에
  "설치 상태를 확인하는 중" 안내를 그리고, 항목 감지를 함께 돌려 대기를
  가장 느린 명령 하나로 줄인다(같은 머신에서 9.0초 → 4.4초).

## 스킬 세 개를 넣고 Windows의 npx 실행을 고친다 (2026-11-12, 2.2.0)

2.1.0은 npm에 발행되지 않았다. 아래 2.1.0 항목의 내용도 이 버전으로
처음 배포된다.

- **`skill.html-plan`.** Anthropic 커뮤니티 마켓플레이스의 html-plan(MIT).
  `/html-plan <만들 것>`을 주장 트리·목업·결정 지점이 담긴 대화형 HTML
  계획서 한 장으로 만든다. 마켓 저장소의 하위 경로만 받아 다른 플러그인의
  스킬이 끼지 않는다.
- **`skill.unslop`.** heydamir/unslop(CC-BY-4.0). AI가 만든 티가 나는 UI를
  제품에 맞는 방향으로 다시 디자인한다.
- **`skill.agent-handoff-manager`.** rch4com/agent-handoff-manager(MIT).
  에이전트 사이 작업 인계를 저장하고 이어받는다. 본체가
  `scripts/handoff.py`라 Python 3.10 이상이 PATH에 있어야 한다.
- **Windows에서 npx를 쓰는 설치가 모두 실패하던 문제.** 설치기가 명령
  이름까지 따옴표로 감싸(`"npx"`) cmd.exe가 `npx.cmd` 안의 `%~dp0`를 현재
  디렉터리로 풀었고, `MODULE_NOT_FOUND`로 끝났다. 메타문자 없는 명령
  이름은 이제 감싸지 않는다(Node 26.13·npm 11.20에서 확인).
- **검증.** 새 Git 저장소에서 세 스킬의 설치, 재실행(`Nothing to change.`),
  제거(`--set=`)를 설치기로 왕복했다.

## GitHub Copilot CLI와 VS Code Copilot이 돌아온다 (2026-11-07, 2.1.0)

- **지원 CLI는 여섯이다.** 2.0.0에서 뺐던 GitHub Copilot CLI와 VS Code
  Copilot을 다시 지원한다. 1.x처럼 설정 파일을 직접 쓰지 않고 2.0 방식대로
  각 도구의 명령이 있으면 그 명령으로 배선한다.
- **Copilot CLI.** `copilot plugin marketplace add` + `copilot plugin
  install`, `copilot mcp add/remove`. 둘 다 범위 플래그가 없어 플러그인·MCP를
  사용자 전역으로만 설치한다(Codex와 같다). 감지는 `copilot plugin list --json`과
  `~/.copilot/mcp-config.json`을 읽는다. 플러그인은 Ponytail·superpowers·Matt
  Pocock·Understand Anything(`owner/repo:경로` 직접 설치)을 배선한다. ai-memory는
  `mcp-bridge` MCP로 건다. GSD는 `--copilot --local`(`.github/skills`)이 늘었다.
  MCP 항목은 모두 배선한다.
- **VS Code Copilot.** MCP 항목만 배선한다. VS Code에는 설치 명령이 없어
  (`code --add-mcp`는 제거·목록 명령이 없고 JSON 인자를 Windows에서 인용할 수
  없다) 설치기가 파일을 고치되 사용자 주석은 지킨다 — 저장소 범위는
  `.vscode/mcp.json`의 `servers`(이미 있는 `.gitignore`에는 `!.vscode/mcp.json`
  항목도 보장), 전역 범위는 `~/.copilot/mcp-config.json`의 `mcpServers`(VS Code의
  *Global > Copilot* 대상과 `copilot mcp add`가 나눠 쓰는 파일)다. PATH에
  `code`가 있어야 한다. VS Code에는 플러그인 설치 명령이 없어 플러그인은
  배선하지 않는다.
- **공유 스킬.** 둘 다 `.agents/skills`와 `~/.agents/skills`를 읽으므로 레지스트리
  스킬은 새 단계 없이 둘을 덮는다. 부트스트랩이 쓸 파일은 없다 —
  `chat.useAgentsMdFile`이 실측한 VS Code 1.145에서 기본값이 켜짐이다.
- **검증하지 못한 것.** 이번 릴리스에서 Copilot CLI 플러그인의 설치·제거는
  이 머신에서 다시 돌려 보지 못했다(Ponytail·superpowers는 이미 깔려 있어
  올바르게 감지됐다). 직접 설치(`owner/repo:경로`, Understand Anything)가
  `copilot plugin list`에 어떻게 보이는지도 실측하지 못했다. copilot 세션이
  떠 있으면 플러그인 설치가 `os error 5`로 실패할 수 있다 — 닫고 다시 한다.
  Copilot CLI와 VS Code의 MCP 경로는 이 머신에서 설치·감지·제거 왕복을 확인했다.

## CLI 공식 명령으로 설치하고 지원 CLI를 넷으로 줄인다 (2026-10-24, 2.0.0)

**하위 호환이 깨지는 변경이다.**

- **지원 CLI는 Claude Code·Codex·OpenCode·Antigravity 넷이다.** Gemini CLI,
  Kilo Code, Kiro, Kimi Code, Grok Build, GitHub Copilot CLI, VS Code Copilot
  지원을 끝냈다. 부트스트랩은 그 도구들의 파일(`GEMINI.md`, `.gemini/`,
  `kilo.jsonc`, `.kiro/`, `.kimi-code/`, `.grok/`, `.github/mcp.json`,
  `.github/copilot/`, `.vscode/mcp.json`)과 `chat.useAgentsMdFile`을 더는 만들지
  않는다. 이미 만들어진 파일은 지우지 않는다.
- **선택 항목은 각 CLI의 공식 설치 명령으로 설치한다.** 설정 파일을 직접
  고치던 방식을 버리고 `claude plugin`·`claude mcp`, `codex plugin`·`codex mcp`,
  `opencode plugin`, `agy plugin`·`agy mcp`, `npx skills add`를 부른다.
  OpenCode MCP는 `opencode mcp add`가 대화형뿐이라 `opencode run`으로 편집을
  맡기고 설정 파일을 다시 읽어 확인한다(이 머신에서 OpenCode가 실행되지 않아
  실제 OpenCode로는 검증하지 못했다).
- **설치 범위를 고른다.** 기본은 저장소, `--global`(대화형 화면은 작업 탭의
  `설치 범위` 행)이면 사용자 전역이다. Codex·Antigravity는 플러그인·MCP를
  전역으로만 설치한다. 전역 `--set`은 목록 밖 항목을 지우지 않는다.
- **명령만 볼 수 있다.** `--print`(옛 `--dry-run`의 새 이름, 별칭 유지)와
  검토 화면의 `p`가 실행 대신 같은 명령을 출력한다.
- **설치 후 할 일을 알린다.** CLI마다 한 번씩 새 세션·재시작을, 훅이 있는
  항목은 Codex `/hooks` Trust 단계를, 항목 고유의 전제를 함께 적는다.
- **항목 정리.** `global.ponytail`·`global.superpowers`는 `plugin.ponytail`·
  `plugin.superpowers`의 전역 범위로 합쳤다. ai-memory는
  `plugin.ai-memory`가 되어 Claude Code·Codex에는 상류 마켓플레이스 플러그인을,
  OpenCode·Antigravity에는 `ai-memory mcp-bridge` MCP를 건다. ECC·Matt
  Pocock은 Codex 플러그인도 배선한다. 스킬 묶음(`skill: '*'`)과
  `skill.gsd`·`skill.gstack`·`config.gitmessage.*`는 저장소 범위 전용이다.
- **1.x에서 올릴 때.** 1.x가 저장소 `.codex/config.toml`에 쓴
  `[mcp_servers.<이름>]` 항목은 2.0이 감지·제거하지 않는다(Codex MCP는 이제
  전역 전용이다) — 필요 없으면 손으로 지운다. `--set global.ponytail`·
  `global.superpowers`는 이제 알 수 없는 항목이므로 `--global --set
  plugin.ponytail`·`plugin.superpowers`를 쓴다. `--set mcp.ai-memory`는
  `plugin.ai-memory`로 바꾼다.

## im-not-ai 한글 윤문 스킬을 넣는다 (2026-10-08, 1.28.0)

- **`skill.im-not-ai`.** epoko77-ai/im-not-ai의 스킬 4종(humanize-korean과
  humanize·humanize-scan·humanize-redo 진입점)을 공유 `.agents/skills`에
  복사해(22개 파일, 420KB) 11개 CLI가 함께 본다. 스킬만 들어온다 — 상류
  서브에이전트 9종은 스킬 폴더 밖에 있어, 다중 호출 heavy 경로는 CLI가
  서브에이전트를 직접 돌릴 수 있거나 상류 Claude 플러그인을 쓸 때만
  동작한다.

## 패치 버전을 발행한다 (2026-10-03, 1.25.1)

- **재발행.** 인스톨러 기능 변경 없이 새 패치 버전으로 발행한다.

## impeccable 공유 스킬 판을 넣는다 (2026-10-07, 1.27.0)

- **`skill.impeccable`.** pbakaus/impeccable의 impeccable 스킬을 공유
  `.agents/skills`에 복사해(62개 파일, 2.3MB) 11개 CLI가 함께 본다.
  `plugin.impeccable`과 배타다 — 같은 상류를 두 번 등록할 수 없다. 엔진
  바이너리는 들어 있지 않고, 첫 실행 때 스킬의 `scripts/impeccable`이
  `~/.impeccable`로 내려받는다. 저장소 밖에 쓰는 동작이다.
- **예전 사유를 걷는다.** 스킬 경로는 `npx impeccable install`이
  `.claude/skills` 연결을 갈아치운다는 이유(3.6.0 측정)로 막혀 있었다.
  4.1.0에서는 그렇지 않다 — claude·kiro(Junction)와 codex·antigravity·
  gemini·opencode·grok·copilot(symlink) 모두 링크가 남았다.
  `plugin.impeccable`은 이제 다른 CLI를 스킬 판으로 안내한다.

## CLI-Anything·HyperFrames·Remotion을 넣고 커밋 템플릿이 VS Code를 배선한다 (2026-10-06, 1.26.0)

- **`plugin.cli-anything`.** HKUDS/CLI-Anything(Apache-2.0)의 Claude Code
  플러그인, `--scope project`. `/cli-anything`이 GUI·데스크톱 소프트웨어용
  에이전트 친화 Python CLI를 만든다. 다른 CLI는 사유를 밝히고 건너뛴다 —
  Codex는 사용자 스코프 설치, OpenCode는 수동 복사뿐이다.
- **`plugin.hyperframes`.** heygen-com/hyperframes의 상류 권장 번들
  `hyperframes@hyperframes`(스킬 21종). 비대화형 `skills add`가 21종을 전부
  복사하기 때문에 스킬이 아닌 플러그인으로 넣었다. 렌더에는 Node.js 22+와
  FFmpeg가 필요하다.
- **`skill.remotion`.** remotion-dev/skills의 `remotion-best-practices`를 공유
  `.agents/skills`에 복사한다. 나머지 11개 스킬을 품고 있어(141개 파일,
  1.1MB) 이것만 받는다. Remotion License는 직원 3명을 넘는 영리 조직에 회사
  라이선스를 요구한다.
- **커밋 템플릿이 VS Code도 배선한다.** `config.gitmessage.*`가
  `.vscode/settings.json`에 `git.useEditorAsCommitInput`과
  `github.copilot.chat.commitMessageGeneration.instructions`를 없을 때만
  더한다. 이미 있는 키는 덮지 않고, 제거는 넣은 값과 정확히 같은 키만
  지운다. 그전에는 이 키들이 이 저장소 자신의 설정에만 있어 배포되지
  않았다.

## Archify 스킬을 넣는다 (2026-09-27, 1.25.0)

- **`skill.archify`.** tt-a1i/archify의 archify 스킬을 공유
  `.agents/skills`에 복사해 11개 CLI가 함께 본다. 아키텍처·워크플로·
  시퀀스·데이터 흐름·라이프사이클 다이어그램을 검증을 거친 단독 HTML로
  만든다. 상류에는 기여자용 `archify-review` 스킬도 있어 `--skill archify`로
  하나만 받는다. 동봉 검증기는 `npm install` 없이 Node 18+로 돌고, 첫
  다이어그램 뒤 상류 릴리스 매니페스트를 한 번 확인하며
  `ARCHIFY_UPDATE_CHECK_DISABLED=1`로 끈다.

## ELI5 스킬을 넣는다 (2026-09-18, 1.24.0)

- **`skill.eli5`.** Anthropic 커뮤니티 마켓플레이스
  (anthropics/claude-plugins-community)의 eli5 플러그인이 담은 스킬 하나를
  공유 `.agents/skills`에 복사해 11개 CLI가 함께 본다. `/eli5 <주제>`를 큰
  그림과 짧은 글의 HTML 설명서로 만든다. 상류의 본래 경로는 Claude
  플러그인이지만 훅·명령 없이 스킬 하나라 스킬 판을 택했고, 마켓 저장소에는
  플러그인이 여럿이라 루트가 아니라 `eli5/` 하위 경로를 source로 준다.

## Graft MCP와 I Have ADHD 스킬을 넣는다 (2026-09-17, 1.23.0)

- **`mcp.graft`.** trailhq/Graft의 코드베이스 지식 그래프를 MCP 도구 6종으로
  배선한다. 상류 README가 수동 등록용으로 적은 계약 그대로 `npx -y
  @nanonets/graft mcp`(stdio)를 프로젝트 MCP 설정에 쓰므로 따로 설치할 것이
  없고, `graft build`로 그래프를 먼저 만들면 된다. 상류 `graft init`의 깊은
  연동은 `AGENTS.md`·`GEMINI.md`·Claude 훅·`~/.codex`를 직접 고치는데 그
  파일들은 부트스트랩이 관리하므로 쓰지 않는다. Windows에서는 의존성
  `tree-sitter-kotlin`이 prebuild 없이 C++ 툴체인 컴파일을 요구하고 Node
  24는 컴파일이 안 된다(상류 #400) — 서버 기동은 실측하지 못했고 설정
  쓰기·감지·제거 왕복만 검증했다. note와 README에 적어 두었다.
- **`skill.i-have-adhd`.** ayghri/i-have-adhd의 ADHD 독자용 출력 형식
  스킬(다음 행동부터, 번호 매긴 단계, 곁길 억제, 서두·맺음말 없음)을 공유
  `.agents/skills`에 복사해 11개 CLI가 함께 본다. `/i-have-adhd`로 켜고
  "stop adhd mode"로 끈다. 상류 Claude 플러그인 판이 더 주는 것은 opt-in
  상시 적용 플래그용 SessionStart 훅 하나라 스킬 판을 택했다.

## OfficeCLI 스킬을 넣는다 (2026-09-15, 1.22.0)

- **`skill.officecli`.** iOfficeAI/OfficeCLI의 Office 문서(.docx·.xlsx·.pptx)
  스킬을 공유 `.agents/skills`에 복사해 11개 CLI가 함께 본다. 스킬이
  `officecli` 바이너리를 구동하므로 PATH에 있는 것이 전제다(`npm install -g
  @officecli/officecli` 또는 상류 `install.sh`·`install.ps1`). source는
  저장소 루트가 아니라 `skills/officecli` 하위 경로다 — 상류가 루트에도
  같은 SKILL.md를 두고 있어 루트를 주면 레지스트리가 저장소 전체(94MB,
  1,208개 파일)를 스킬로 복사했다(실측). 하위 경로로는 SKILL.md 하나만
  들어온다.
- **미발행분을 함께 싣는다.** 오빠두 갤러리 design.md 프로바이더 코드
  (재배포 허가 대기라 미등록)와 Dependabot 설정.

## 상류에서 온 이름이 정규식이 되는 자리를 막고, 조용한 오판 셋을 고친다 (2026-09-06, 1.21.1)

**보안 감사 관점으로 네 번째 검토를 했다.** 경로·명령 인용은 세 차례 검토가
덮었지만, 읽은 데이터가 **정규식**이 되는 자리는 아무 검사도 지나지 않았다.
나머지는 실패를 성공처럼 보이게 하던 세 곳이다. 고침마다 재현 테스트를 먼저
두었다.

- **레지스트리 스킬 제거가 잠금 파일의 이름에 깨지지 않는다.** 스킬 이름은
  상류 SKILL.md에서 오는데, `evil(`처럼 정규식 메타문자가 들면 RegExp 생성이
  던져 `npx skills remove`를 부른 뒤 나머지 스킬을 남긴 채 죽었다. 이름을
  이스케이프하고, 인자·경로로 쓸 수 없는 이름(선행 대시·경로 구분자·`..`)은
  건너뛰되 잠금 항목은 함께 지운다. 이스케이프와 경로 세그먼트 가드는 새 잎
  모듈 `untrusted.mjs` 하나로 모아 TOML 섹션 제거·design-md와 함께 쓴다 —
  design-md 아래에 두면 그것을 뺀 CI의 "의존성 없는 트리"에서 `--list`가
  원시 오류로 죽는다(첫 발행 시도가 그렇게 실패했다).
- **VS Code 설정 키를 주석에서 발견하고 "있음"으로 넘기지 않는다.** 문자열
  포함 검사라 `// see "chat.useAgentsMdFile"` 같은 주석이나 다른 키의 값에
  이름이 있으면 키를 넣지 않고 성공 로그를 냈다 — VS Code Copilot이
  AGENTS.md를 영영 읽지 못하는데 화면은 성공이었다. 줄 머리의 `"키":`만 본다.
- **내부 import 오타가 "의존성을 설치하세요"로 둔갑하지 않는다.** 상대 경로
  파일 부재도 같은 오류 코드로 오는데, Node는 문구로 가른다("Cannot find
  package" / "Cannot find module"). 패키지 부재만 안내로 바꾼다.
- **설치 기록의 skillMode·managed를 걸러 읽는다.** `lang`은 걸렀지만
  `skillMode: "bogus"`와 배열 `managed`는 그대로 update의 어댑터까지 흘렀다.
  허용값 목록은 `args.mjs` 한 곳으로 모았다.
- **PowerShell 런처가 npm install 실패에서 멈춘다.** .sh는 `set -e`로 멈추는데
  .ps1은 확인 없이 node를 실행해 실패가 "의존성 없음" 안내로 바뀌어 보였다.
- **워크플로.** publish.yml에 워크플로 수준 `permissions: contents: read`를
  둔다(test 잡이 저장소 기본 권한을 받고 있었다). 두 워크플로 모두 `npm ci`로
  잠금 파일과 어긋나면 실패하게 한다.
- **npm 패키지 README의 안전 원칙에 범위를 적는다.** "홈 설정을 절대 건드리지
  않는다"고 했지만 `global.*` 두 항목은 홈에 쓴다 — 루트 README처럼
  "부트스트랩이 지키는 규칙"으로 한정하고 예외를 밝힌다.

## 옮긴 저장소의 스킬 링크가 스스로 복구되고, 작업이 실패해도 화면이 살아남는다 (2026-09-06, 1.21.0)

**소스를 두 번 더 훑어 첫 검토가 지나친 층 — TUI, 템플릿, 코드와 문서의
일치 — 과 도구 아래에서 환경이 바뀔 때 무슨 일이 나는지를 봤다.** 고침마다
실물을 돌리는 테스트를 함께 두었고, 저장소를 옮기는 경우는 Windows에서
고치기 전후를 끝까지 재현했다.

- **끊긴 스킬 링크는 보존하지 않고 다시 만든다.** Windows Junction은 만들
  때의 절대 경로를 담아, 저장소 이름을 바꾸거나 옮기면 `.claude/skills`가
  더는 없는 경로를 가리킨다. 예전에는 이를 "다른 곳을 가리키는 링크"로
  보고 영원히 보존했다 — 매 실행마다 경고가 찍히고 Claude Code는 공유
  스킬을 하나도 보지 못했다. 대상이 사라진 링크는 보존할 것이 없으니
  지우고 다시 만든다. 링크 자체는 realpath가 실패하므로 부모 디렉터리를
  대신 엄격 검사한다.
- **작업 행이 던져도 화면이 죽지 않는다.** 깨진 설치 기록에서 부트스트랩을,
  읽기 전용 설치 위치에서 카탈로그 동기화를 돌리면 TUI가 통째로 종료되고
  고르던 선택이 사라졌다. 이제 화면 아래에 "작업이 실패했습니다: …"를 찍고
  목록으로 돌아온다 — 적용 단계가 이미 하던 격리와 같다.
- **상류 README에서 온 이름은 경로가 되기 전에 거른다.** README 파서는
  `..`과 백슬래시를 통과시킨다. 설치 경로는 이미 막혀 있었지만 카탈로그
  파일에는 원래 이름이 남았고, 번들 스크립트가 그것을 `cache/<provider>/
  <name>`으로 이어 붙였다. 카탈로그 동기화가 저장 전에 안전하지 않은 이름을
  버리고, 번들 스크립트도 다시 확인한다.
- **깨진 TOML은 JSON과 같은 규칙으로 거부한다.** 파싱 실패가 "섹션 없음"
  으로 읽혀, 닫는 대괄호가 빠진 `config.toml`에 MCP를 넣으면 깨진 파일 끝에
  같은 섹션이 하나 더 붙었다. 읽기·쓰기 모두 "TOML이 깨져 있습니다: …
  (파일)"로 멈추고 아무것도 쓰지 않는다.
- **열 폭이 이모지를 두 칸, 결합 문자를 0칸으로 센다.** 이모지가 든
  DESIGN.md 라벨은 그 행이 오른쪽으로, 기본 글자 + 결합 악센트로 쓴 글자는
  왼쪽으로 밀렸다.
- **자잘한 정리.** gstack 제거가 설치 때 넣은 `.gitignore` 두 줄을 도로
  가져간다. 설명 줄임이 코드 포인트로 잘라 이모지를 반으로 가르지 않는다.
  `status` 도움말이 npm 레지스트리에 묻는다는 사실을 적는다(5초 제한,
  오프라인이면 그 자리만 비운다).
- **README의 "설치기가 실행하는 것" 표가 온전해졌다.** 다섯 종류만 적고
  "세 항목 모두 제3자 코드를 실행한다"고 썼는데, 레지스트리 스킬 11개
  (`npx -y skills@latest add …`)와 전역 항목 둘(`codex`·`copilot`·`gemini`·
  `grok` 플러그인 설치와 사용자 전역 `opencode.json` 직접 수정)이 각자
  줄을 얻었고 저장소 밖에 쓴다는 표시가 붙었다.
- **푸시와 PR마다 테스트가 돈다.** 새 `ci.yml`이 Node 20·22에서 스위트를
  돌리고 셸 런처 문법을 검사한다. 예전에는 발행 태그를 밀 때만 돌았다.

## 큰 설치가 출력 크기로 실패하지 않고, update가 실패를 보고한다 (2026-09-05, 1.20.0)

**소스 전체를 검토해 "성공" 뒤에 숨어 있던 버그 셋과, 읽기 전용 명령이
약속보다 덜 하던 자리 몇 곳을 찾았다.** 자식 프로세스나 파일시스템을
스텁으로 대신하는 테스트에서는 하나도 드러나지 않아, 고침마다 실물을
돌리는 테스트를 함께 둔다.

- **1MB를 넘는 자식 출력이 설치를 죽이지 않는다.** `makeExec`가 `maxBuffer`를
  정하지 않아 Node 기본값 1MB가 적용됐다 — 넘기면 Node가 자식을 죽이고
  "stdout maxBuffer length exceeded"로 실패시킨다. 파일마다 한 줄씩 찍는
  설치(gsd 3,500파일, hallmark references 100여 개)가 반쯤 깔린 채 실패로
  찍힐 수 있었다. 상한을 64MB로 두고 실제 2MB 출력 자식으로 검증했다.
- **`update`가 어댑터 실패를 보고하고 exit 1로 끝난다.** 어댑터 단계는
  `ok: false`를 격리해 돌려줬지만 요약은 갱신·신규·드리프트만 세고 진입점은
  종료 코드를 세우지 않았다 — 스킬 링크가 끊긴 채 "갱신 0건", exit 0으로
  끝났다. 이제 bootstrap과 같은 `✖ 경로 — 사유` 형식으로 찍고 0이 아닌
  코드로 끝난다.
- **`update --force`가 untracked 파일을 세지 않는다.** 깨끗한 트리 검사가
  `git status --porcelain`이라 `??`로 나오는 스크래치 파일 하나가 `--force`를
  막았다. 덮어쓸 수 있는 것은 추적 파일뿐이니 추적 변경만 본다
  (`--untracked-files=no`).
- **`--help`가 Git 저장소 밖에서도 동작한다.** 저장소 검사가 도움말 검사보다
  앞서 있어, 보통 디렉터리에서 `agent-setup --help`를 치면 "Run this inside
  a Git repository"로 죽었다.
- **`status`가 최신 발행 버전을 보여준다.** `· 최신 X` 문구와 보고 필드는
  있었지만 `runStatus`가 값을 넘기지 않았다. 이제 npm 레지스트리에 5초
  제한으로 묻고, 어떤 실패(오프라인·404·이상한 응답)든 자리를 비울 뿐
  명령을 죽이지 않는다.
- **깨진 JSON은 고치지 않고 거부한다.** jsonc-parser의 `parse`는 던지지
  않는다 — 닫는 괄호가 빠진 파일이 "복구된" 값으로 읽혀 `has()`는 MCP가
  설치됐다 하고 `setKey`는 깨진 파일에 새 키를 끼워 넣었다. 읽기·쓰기
  경로가 파싱 오류 목록을 확인해 "JSON이 깨져 있습니다: CloseBraceExpected
  (line N)"으로 파일 이름과 함께 멈추고 아무것도 쓰지 않는다. 주석과 후행
  콤마는 JSONC라 그대로 허용한다.
- **발행 워크플로의 npm을 `@latest` 대신 메이저 11로 고정한다** — provenance에
  서명하는 도구가 태그마다 달라지지 않게.

## 화면이 변경 예정을 말하고 CLI 수가 11로 맞는다 (2026-09-05, 1.19.0)

**체크 표시가 "지금 체크됐나"만 말해서, Enter를 누르면 무슨 일이 날지는
사용자가 머릿속에서 빼기 연산을 해야 했다.** 설치된 항목의 `×`와 새로 고른
`×`가 같았고, 설치된 항목의 체크를 풀면 빈 칸이 돼 힌트의 '설치됨'과
조합해야 제거 예정임을 알 수 있었다. 이번 판은 선택 화면이 결과를 말하게
하고, 지원 CLI 수를 부트스트랩과 같은 11로 맞추며, 실측으로 뒤집힌 사실
둘을 반영한다.

- **체크 표식이 변경 예정을 말한다.** `[×]` 설치돼 있고 그대로 둠, `[+]`
  설치(또는 보완 설치) 예정, `[-]` 설치돼 있는데 풀어서 제거 예정, `[ ]`
  없고 안 고름. 머리글에 `변경 예정 3건 (+2 -1)`이 늘 붙는다 — `선택 3 /
  전체 106`은 설치 상태의 합계라 Enter의 결과를 말하지 않았다. 판정은
  `planChanges`와 같은 함수라 검토 화면과 숫자가 어긋날 수 없다.
- **커버리지 표기가 탭과 무관하게 한 규칙이다.** 지원 CLI가 넷 이하면 이름
  (`claude·opencode`), 그보다 많으면 `CLI n/11`. 예전에는 PLUGIN 탭만 이름을
  찍었다. 검토 화면도 같은 규칙으로 이름을 적는다 — 숫자만 있으면 어느
  CLI인지 알려고 Esc로 되돌아가야 했다. 전역 항목은 이 머신에 없는 CLI를
  나열에서 빼고 `gemini 없음`으로 따로 적는다 — 상세에는 "CLI 없음"이라
  하면서 행에는 그 이름이 그대로 찍혀 어느 쪽이 참인지 알 수 없었다.
- **CLI 수가 11이다.** 부트스트랩은 도구 11개를 지원한다고 하는데 화면은
  `CLI 10/10`을 찍었다 — Antigravity가 빠져 있었다. 이제 목록에 들어가되
  프로젝트 스코프 MCP 파일이 없어 MCP 항목에는 `10/11`에 그 사유가 붙고,
  공유 `.agents/skills`를 네이티브로 읽으므로 스킬 항목은 `11/11`이다.
- **Copilot CLI의 stdio MCP 제약이 사실이 아니었다.** README는 루트
  `.mcp.json`의 `type: "stdio"`가 Copilot CLI에서 붙지 않는다고 적었다.
  Copilot CLI 1.0.82의 `app.js`를 읽어 확인한 바로는 로컬 서버 판정이
  `type`이 없거나 `"local"`이거나 `"stdio"`일 때 전부 참이라 그 형식도
  붙는다. stdio MCP도 copilot에 그대로 배선하며 README를 바로잡았다.
- **grok 전역 판을 배선한다.** `global.superpowers`(`grok plugin install
  superpowers@xai-official --trust`)와 `global.ponytail`(`grok plugin install
  DietrichGebert/ponytail --trust`)을 이 머신(grok 1.0.5)에서 설치·감지·제거
  왕복으로 실측했다. 기록은 `~/.grok/installed-plugins/registry.json`의
  `repos[*].plugins`이고 감지는 그것만 본다 — 제거(`grok plugin uninstall …
  --confirm`)가 `~/.grok/config.toml`의 `[plugins].enabled` 이름을 남기는
  상류 동작 때문에 enabled를 보면 제거 뒤에도 영원히 설치됨으로 읽힌다.
  그 잔존은 note에 적고 건드리지 않는다.
- **바닥글이 80칸에서 두 줄로 접힌다.** 예전에는 한국어 힌트가 `Ctrl+A 전체
  C…`에서 끊겨 CLI 필터(`Ctrl+F`)·상세(`Ctrl+D`)·미리보기(`Ctrl+O`)를
  발견할 길이 없었다. 종료 키는 마지막 줄 오른쪽 끝에 그대로 남고, 목록
  높이·PgUp/PgDn도 같은 산식을 쓴다. `F1`이 키 안내 화면을 띄우고(닫는 키는
  명령으로 해석하지 않는다), `Home`/`End`로 목록 처음·끝으로 가며, 터미널
  크기를 바꾸면 키 입력 없이 새 크기로 다시 그린다.
- **상세 패널이 80×24에 더 많이 들어간다.** 배선 CLI 목록을 세로 열 줄
  대신 이름 경계에서 접은 한두 줄로, MCP는 `CLI 경로` 쌍을 한 줄에 들어가는
  만큼 가로로 채운다. 미배선 이름 나열도 이름 경계에서 줄바꿈한다.
- **자잘한 정리.** CLI 필터 위치가 `codex (2/11)`처럼 CLI 사이에서만 센다
  ("전체"까지 세어 `3/11`이었다). design.md 동기화 세 작업은 DESIGN.MD 탭
  맨 위로 옮겨 작업 탭에는 언어·부트스트랩만 남는다. 탭 건수는 항목만 세어
  DESIGN.MD가 `76`이다(작업 행까지 `79`였다). 라벨 열은 넓은 화면에서 긴
  라벨만큼 늘고 80칸에서는 24칸을 유지한다. 머리글은 자리가 없으면 저장소의
  마지막 디렉터리 이름만 쓴다.
- **`--list`가 화면과 같은 정보를 낸다** — 커버리지, 대상 파일, 설치 위치.
  CI가 읽는 경로라 상태·이름만으로는 "내 CLI에서 되나"를 알 수 없었다.
- **외부 명령에 10분 시간 제한.** `npx`·`git clone`이 네트워크에서 멈추면
  영원히 기다렸고 Ctrl+C도 항목 경계에서만 봤다. 넘기면 "N초 안에 끝나지
  않아 중단했습니다: 명령"으로 실패 처리된다.
- **실측 날짜가 데이터가 됐다.** 항목마다 `verified`를 두고 `status`가 90일
  넘긴 항목을 `실측 오래됨`으로 알린다 — 미배선 사유는 상류를 실측한 날의
  사실이라, 위 Copilot 건처럼 낡으면 거짓이 된다. 사유 문구에는 "직접
  하려면" 안내를 덧붙였다.
- **문서.** README 맨 위에 5분 시작 절을, 도구별 연결 방식 끝에 미지원
  도구(Cursor·Windsurf·Cline/Roo·Amp·Droid·Qwen Code) 설명을 더했다 — 이
  머신에서 실측할 수 없어 배선하지 않는다는 사실과 추가 지점을 적었다.

kiro는 CLI가 IDE 실행기라 헤드리스로 스킬 인식을 잴 수 없어, gstack의 kiro
사유는 그대로 미실측으로 남는다.

## Strix·Prompt Master가 들어오고 bkit이 빠진다 (2026-09-02, 1.18.0)

레지스트리 스킬 둘이 카탈로그에 들어오고 플러그인 항목 하나가 빠집니다.
스크래치 저장소에서 두 항목의 설치·감지·제거 왕복을 실측했습니다.

- **`skill.strix`** — [usestrix/strix](https://github.com/usestrix/strix)의
  보안 테스트 스킬 9종(침투 테스트·OWASP Top 10·취약점 탐지와 수정 흐름)을
  `--skill '*'`로 공유 `.agents/skills`에 한 번에 복사합니다. 제거 대상은
  `skills-lock.json`의 출처 기록으로 고릅니다. 스킬이 Strix 에이전트를
  구동하므로 PATH의 `strix` 바이너리가 전제입니다 — 자체 호스팅은
  `pipx install strix-agent`에 Docker와 `STRIX_LLM`·`LLM_API_KEY`가 더
  필요하고, 관리형은 `strix cloud login`으로 시작합니다. 승인된 대상에만
  쓰세요.
- **`skill.prompt-master`** —
  [nidhinjs/prompt-master](https://github.com/nidhinjs/prompt-master).
  AI 도구용 프롬프트를 만들고 다듬는 스킬로, 프롬프트 작성·수정을 명시적으로
  요청할 때만 활성화됩니다. 본문이 하네스 중립이라 10개 CLI가 함께 씁니다.
- **`plugin.bkit` 항목이 카탈로그에서 빠집니다.** 이미 설치된 저장소의
  플러그인은 건드리지 않습니다 — 카탈로그에서 빠지면 `--set ""`도 더는
  제거하지 않으므로, 지우려면 `claude plugin uninstall bkit@bkit-marketplace`를
  직접 실행하세요.

## PLUGIN 탭이 설치 범위를 갈라 보여 준다 (2026-08-24, 1.17.0)

**"이 체크 하나가 내 컴퓨터 전체를 건드리나, 이 저장소만 건드리나"가 화면에
없었다.** superpowers가 두 행(플러그인 판·전역 판)으로 나오는데 구분은 라벨
접미사와 상세 패널 힌트뿐이라, 전역 판을 고르고도 저장소 밖이 바뀐다는 사실을
적용 후에야 알 수 있었다. 표시 계층만 바꿔 그 사실을 세 지점에서 드러냈다 —
데이터 모델과 설치 동작은 그대로다.

- **PLUGIN 탭이 범위 그룹으로 갈라진다.** "저장소 범위 — 이 저장소에만 적용" /
  "머신 전역 — 이 컴퓨터 전체에 적용" 두 헤더가 붙고, 행 라벨에
  `(저장소)`/`(전역)` 접미사, 힌트에 대상 CLI 이름(codex·gemini·opencode·
  copilot)이 나열된다. 접미사는 모든 plugin 행에 균일하게 붙는다 — 검토·진행·
  결과 화면에는 그룹 헤더가 없어 접미사만이 두 판을 가르기 때문이다.
- **전역 항목을 켜는 순간 상태줄이 알린다** — "머신 전역 항목 — 이 컴퓨터
  전체에 적용됩니다". 배타 전환 안내가 있으면 그쪽이 우선한다 — 상태줄은 한
  줄뿐이고 선택이 뒤집힌 사실이 더 급하다.
- **검토 화면이 전역 변경을 갈라 경고한다.** 전역 변경이 하나라도 있으면
  범위별 소제목으로 나뉘고 "머신 전역 변경 N건 — 이 저장소 밖 설정(~/.codex
  등)이 바뀝니다" 경고가 붙는다. 전부 저장소 범위인 흔한 경우에는 화면이
  기존과 같다 — 소제목이 매번 나오면 아무도 읽지 않는다. 지면이 소제목까지
  감당 못 하는 낮은 터미널(height ≤ 10 실측)에서는 소제목을 버리고 경고만
  남긴다 — 원안은 이 경계에서 화면이 넘쳤고, 높이 6~24를 도는 회귀 테스트로
  막았다.
- **진행·결과·`--list` 출력도 같은 접미사를 쓴다.** 라벨을 찍는 자리 전부가
  공용 헬퍼(scopedLabel) 하나를 지나고, `--list` 출력에 회귀 가드 테스트를
  두었다. 항목 파일의 수기 접미사('superpowers (plugin)' 등)는 제거했다.

새 설치 경로는 없다 — Claude 전역 판 같은 추가는 이번 범위에서 뺐다. CLI마다
가능한 범위가 다른 사실(claude만 양쪽, codex 등은 전역만)은 그대로 두고
보여 주기만 명확히 했다.

## GSD를 다섯 런타임에 한 번에 배선한다 (2026-08-16, 1.16.0)

**"GSD도 스킬인데 다른 하니스에서 쓸 수 없나"에서 출발했다.** 답은 절반쯤
그렇다 — 상류 런타임 18종 중 이 저장소의 CLI이면서 프로젝트 스코프로 깔리고
그 CLI가 실제로 읽는 것은 다섯이다. 그 다섯을 전부 배선했다.

- **claude·codex·opencode·copilot·kilo.** 산출 위치와 읽기를 전부 실측했다 —
  claude는 `.claude/commands`(skills가 아니다), codex는 `.codex/skills`,
  opencode는 `.opencode/skills`, copilot은 `.github/skills`, kilo는
  `.kilo/skills`. 읽는 쪽도 확인했다: `codex debug prompt-input`이 프로젝트
  스킬 루트로 등록하고, `opencode debug skill`이 로드하고, `copilot skill
  list`가 gsd-* 전부를 표시한다.
- **호출은 한 번이다.** 상류가 플래그 동시 지정을 받는다(`--claude --codex
  --local`이 두 디렉터리를 만드는 것을 실측). 그래서 다섯을 한 번에 깔고,
  이미 있는 런타임은 빼고 부른다 — 부분 설치를 완성할 때 3,500개 파일을
  다시 쓰지 않기 위해서다.
- **제거도 플래그를 전부 넘긴다.** 런타임 플래그 없는 `--uninstall`은 기본값
  claude만 지운다 — 넷이 남는다. 설치된 것을 모아 한 번에 넘기는 것으로
  막았고, 실제로 3,524개 파일이 14개로 줄어드는 것을 확인했다.
- **상태는 `gsd-` 이름으로 센다.** 상류 제거가 `gsd-install-state.json`과 훅
  파일 몇 개를 남기는데(디렉터리도 남는다), 파일 존재만 보면 제거한 런타임이
  영원히 설치됨으로 읽힌다. 스킬 이름 기준이라 잔재에 속지 않는 것을 실측으로
  확인했다. 잔재를 우리가 지우지는 않는다 — 같은 자리에
  `.opencode/opencode.json` 같은 공유 설정 파일이 섞여 있어, 우리가 만들지
  않은 것을 지우는 쪽이 더 위험하다.
- **못 하는 넷의 사유가 전부 다르다.** gemini는 상류가 명시 제거(2026-06
  종료), kimi는 `--kimi --local`이 "Project-level Kimi install semantics
  remain deferred"로 거부해 전역만 가능, kiro·grok·vscode는 상류 런타임 목록에
  없다.

**gstack은 배선을 늘리지 않았다 — 이미 닿고 있었다.** 이 항목이 clone하는
`.claude/skills/gstack`은 부트스트랩 저장소에서 Junction이라 실물이 공유
`.agents/skills`에 앉는다. 거기서부터는 CLI의 스킬 스캔 깊이가 도달 범위를
정한다: 중첩 프로브로 재 보니 **codex·opencode는 재귀 스캔이라 개별 스킬까지,
copilot은 1단계만 훑어 라우터 스킬 하나만** 본다. 상류 `--host` 경로는 홈에
까는 사용자 스코프라 여전히 쓰지 않는다. 미배선 사유를 이 실측대로 갈랐다 —
"상류에 경로가 없다"고만 적혀 있던 자리가 실제 도달 여부를 말하게 됐다.

`defineSkill`이 `supports`를 받는다. 지금까지 스킬 항목은 claude 하나로
고정이었는데, 상류가 런타임별 설치를 주는 항목이 생겨 목록을 넘길 수 있게
했다 — 넘긴 CLI는 미배선 사유 대상에서 빠진다.

## agent-browser·find-skills·mcp-builder 공유 스킬을 넣는다 (2026-08-15, 1.15.0)

**레지스트리 스킬 셋을 더한다.** 셋 다 `npx skills add … --agent universal
--copy`로 공유 `.agents/skills`에 실물을 복사하므로 한 번 설치로 10개 CLI가
함께 본다. 스크래치 저장소에서 설치·제거를 실측했다 — 디렉터리와
skills-lock.json 항목이 정확히 셋 생기고 정확히 셋 사라진다.

- **`skill.agent-browser`** (vercel-labs/agent-browser) — 브라우저 자동화
  CLI를 쓰게 하는 스킬. SKILL.md는 안내 스텁이고 실제 워크플로 지침은 설치된
  CLI가 런타임에 준다(`agent-browser skills get core`) — 그래서 PATH의
  `agent-browser` 바이너리(`npm i -g agent-browser` 후 최초 1회
  `agent-browser install`, Chrome for Testing 다운로드)가 사실상 전제고
  note가 알린다. 본문은 Bash 호출뿐이라 하네스 중립이고, frontmatter의
  allowed-tools·hidden은 Claude 문법이라 다른 CLI는 무시한다. 네이티브
  바이너리는 Windows x64를 포함한다.
- **`skill.find-skills`** (vercel-labs/skills) — 공개 스킬 레지스트리를
  검색해 설치를 안내한다. 이 저장소의 레지스트리 항목들이 쓰는 `npx skills`
  CLI 본체 리포가 자체 배포하는 유일한 스킬이다. npx skills 명령만 지시해
  하네스 중립이다.
- **`skill.mcp-builder`** (anthropics/skills) — MCP 서버 제작 가이드
  (Python FastMCP·Node MCP SDK). 상류 리포 17종 중 이 하나만 `--skill`로
  고른다. 본문이 참조하는 reference/ 문서 4종과 스킬별 LICENSE.txt
  (Apache-2.0)가 스킬 디렉터리에 함께 복사돼 상대경로도 고지도 유지된다 —
  실측으로 확인했다. 리포 단위 라이선스는 없고 스킬별로 갈린다.

가이드가 함께 꼽은 design-taste-frontend(skill.taste)와 GSD(skill.gsd)는
이미 있던 항목이다 — GSD는 가이드의 `--global` 대신 이 저장소의 원칙대로
`--claude --local`(프로젝트 스코프)로 배선돼 있다. 항목이 셋 늘어 발행
파일은 146개에서 149개가 된다.

## Ponytail도 하니스 전역으로 설치할 수 있게 한다 (2026-08-15, 1.14.0)

**전역 판 둘째 항목.** 상류 재검증(2026-08-15)에서 ponytail이 superpowers와
같은 헤드리스 경로를 갖춘 것이 확인됐다 — codex·copilot은 마켓플레이스
2단계, gemini는 `gemini extensions install`. 새 항목 `global.ponytail`이
그 세 자리를 맡는다.

- **공통 기구를 `lib/global-plugin.mjs`로 뺐다.** 감지(codex config.toml·
  copilot config.json·gemini extensions·전역 opencode.json), copilot 한 번
  재시도, "이 머신에 있는 CLI 기준" 상태 판정, `--set` 보호까지 —
  superpowers 판이 실측으로 굳힌 동작을 두 항목이 그대로 공유한다.
  항목 파일에는 상류 좌표와 미배선 사유만 남는다.
- **claude·opencode는 다루지 않는다.** 둘은 프로젝트 항목(`plugin.ponytail`)
  이 저장소 스코프로 배선하는 자리다 — 전역 판이 겹치면 같은 플러그인이
  두 번 등록된다.
- **codex는 설치 후 대화형 후속 단계가 있다.** 상류가 `/hooks`로 훅 등록
  확인과 새 스레드 시작을 안내한다 — 명령으로 대신할 수 없어 note로 알린다.
  제거도 상류는 `scripts/uninstall.js` 선행을 안내하는데 하니스마다 위치가
  달라 자동화하지 않는다 — 이 항목은 플러그인만 제거한다.
- **grok은 이번에도 제외.** 상류 명령(`grok plugin install
  DietrichGebert/ponytail --trust`)은 있지만 감지·제거 경로를 실측할 CLI가
  없다 — superpowers 전역 판과 같은 기준이다. kiro·vscode는 상류가 룰 파일
  수동 배치만 안내한다.

항목이 하나, 공용 모듈이 하나 늘어 발행 파일은 144개에서 146개가 된다.

## superpowers를 하니스 전역으로도 설치할 수 있게 한다 (2026-08-15, 1.13.0)

**프로젝트 스코프로 배선할 수 없는 하니스가 남아 있었다.** 상류는 14개
하니스를 하니스별 설치로 지원하는데, 이 저장소가 내는 길은 Claude 플러그인
판과 공유 스킬 판까지였다 — codex·copilot·gemini·opencode에 상류 플러그인
판을 넣는 길은 "직접 설치하세요"뿐이었다. 새 항목 `global.superpowers`가
그 네 자리를 맡는다: 전역 설치 여부를 확인하고, 없으면 하니스별 공식
명령으로 설치한다.

- **이 저장소의 첫 사용자 전역(scope: user) 항목이다.** 지금까지 모든 항목은
  저장소 안에만 썼다. 이 항목은 성격상 홈을 만져야 하므로 화면에 "사용자
  전역"을 표시하고, repoPath 계열 가드를 일부러 쓰지 않는다.
- **설치·감지·제거 전부 실측 근거다(2026-08-15).** codex와 copilot은 작업
  머신에서 실제로 설치하고 관찰하고 제거했다 — codex 기록은
  `$CODEX_HOME/config.toml`의 `[plugins."superpowers@…"]` 섹션이고
  CODEX_HOME 재지정을 실제로 쓰는 환경이 있어 환경변수를 따라간다. copilot
  기록은 `~/.copilot/config.json`의 `installedPlugins[]`(주석이 있는
  JSONC — 파서가 이미 감당한다). gemini는 공식 extensions 문서, opencode는
  상류 `.opencode/INSTALL.md`가 안내하는 전역 `opencode.json`의 `plugin`
  배열 그대로다.
- **copilot 명령은 한 번 재시도한다.** 다른 copilot 세션이 떠 있으면
  install·uninstall이 os error 5로 한 번 실패했다가 재시도에 성공하는 것을
  실측했다.
- **상태는 이 머신에 있는 CLI 기준이다.** gemini 없는 머신에서 gemini를
  누락으로 세면 영원히 partial이라 apply가 매번 헛돈다 — 없는 CLI는
  대상에서 빼고 그 사실을 detail과 결과 메시지로 알린다.
- **codex 제거는 감지가 찾은 id를 그대로 지운다.** `superpowers@openai-curated`
  처럼 다른 마켓플레이스로 설치된 판이 실제로 있었다 — id를 새로 조립하면
  그 판을 놓친다. 마켓플레이스 등록은 남긴다: 우리가 등록했다는 보장이 없고
  같은 마켓의 다른 플러그인이 쓸 수 있다.
- **grok·kimi는 배선하지 않고 사유를 표시한다.** grok은 상류 명령
  (`superpowers@xai-official`)이 있으나 감지·제거 경로를 실측할 CLI가 없고,
  kimi는 설치가 대화형 `/plugins`뿐이다.
- **`skill.superpowers`와 배타로 묶지 않았다.** 저쪽은 이 저장소에만, 이쪽은
  머신 전체에 작용해 평면이 다르고 "claude는 프로젝트 플러그인 + 나머지는
  전역" 조합이 정당하다. 함께 켜면 겹치는 CLI가 같은 스킬을 두 곳에서
  본다는 것은 note에 적었다.
- **`--set` 생략은 전역 항목을 제거하지 않는다.** `--set`은 목록 밖 항목을
  제거하는 "저장소 상태 선언"인데, 전역 항목까지 그 규칙에 태우면 무관한
  `--set` 실행 하나가 머신 전체 설치를 걷어 간다 — 스크래치 저장소에서 스킬
  둘을 `--set` 하다가 copilot의 전역 superpowers가 함께 제거되는 것을
  실측하고 막았다. 전역 항목의 제거는 TUI에서 명시적으로 해제해 검토 화면을
  거친다.

전역 항목의 detect는 홈을 읽으므로, 실제 항목으로 TUI를 모는 테스트가 개발
머신의 설치 상태를 타지 않도록 테스트 하네스가 홈을 임시 디렉터리로 돌린다.
항목이 하나 늘어 발행 파일은 143개에서 144개가 된다.

## superpowers와 Matt Pocock을 공유 스킬로도 넣을 수 있게 한다 (2026-08-15, 1.12.0)

**두 항목은 Claude Code 하나에만 닿고 있었다.** 상류가 다른 CLI도 지원한다는
것은 1.11.1에서 사유로 밝혔지만, 밝히기만 하고 길을 내지는 않았다. 이제 공유
`.agents/skills`로 넣는 판을 따로 둔다 — 실측으로 10개 중 6개가 그 경로를
네이티브로 읽고, 나머지 셋은 부트스트랩이 만든 Junction으로 닿는다.

- **`skill.superpowers`** — 스킬 14종. `skill.mattpocock-skills` — 35종.
  Matt Pocock은 상류가 `npx skills add mattpocock/skills`를 직접 안내하는
  경로라 곁길이 아니다.
- **플러그인 판과 배타다.** 두 경로를 함께 켜면 같은 스킬이 플러그인 캐시와
  공유 디렉터리 양쪽에서 잡혀 중복 등록된다. 커밋 템플릿에 쓰던 배타 기구를
  그대로 얹어, TUI는 형제를 자동으로 끄고 `--set`에 둘 다 주면 거절한다.
  라벨도 `superpowers (plugin)` / `superpowers (skills)`로 갈랐다.
- **무엇을 잃는지 적었다.** 스킬 판은 상류 훅이 오지 않는다 — superpowers는
  대화 시작 시 `using-superpowers`를 주입하는 session-start 훅이 빠지고,
  Matt Pocock은 훅이 없어 잃는 것이 없다.
- **여러 스킬을 넣는 항목은 지울 이름을 스스로 모른다.** 근거는 레지스트리가
  저장소 루트에 남기는 `skills-lock.json`뿐이다. 같은 출처의 항목만 골라
  지우므로, 한 저장소에 여러 레지스트리 스킬이 있어도 남의 것은 건드리지 않는다.
  `skill: '*'`인 항목은 detect가 볼 대표 스킬(anchor)을 반드시 지정해야 하며,
  빠뜨리면 정의 시점에 막는다.

**잠금 파일 누수도 함께 고쳤다 — 원래 있던 결함이다.** 레지스트리의 remove는
디렉터리도 잠금 항목도 남긴다. 디렉터리는 예전부터 우리가 지웠지만 잠금 항목은
그대로여서, 제거를 끝낸 저장소의 `skills-lock.json`이 계속 "설치돼 있다"고
말했다. 커밋해서 나누는 파일이라 동료가 복원하면 지운 스킬이 되살아난다.
이제 우리가 넣은 항목만 지우고, 남는 스킬이 없으면 파일째 치운다.

기존 레지스트리 스킬 5종에도 그대로 적용된다. 실제 설치·제거로 확인했다 —
superpowers 14개를 넣고 diagram-design과 함께 둔 뒤 superpowers만 지웠을 때
디렉터리도 잠금 항목도 정확히 14개만 사라졌다.

항목이 둘 늘어 발행 파일은 141개에서 143개가 된다.

## 미배선 사유를 22개 항목 전수 재측정으로 맞춘다 (2026-08-15, 1.11.1)

**상세 패널의 "왜 이 CLI에는 배선하지 않는가"가 여섯 자리에서 거짓이었다.**
22개 항목 × 10개 CLI를 상류 README와 실제 CLI로 다시 재고, 사실과 어긋난 곳만
고쳤다. 설치·제거 로직은 한 줄도 바뀌지 않는다 — 화면에 나가는 문장만 바뀐다.

- **상류가 그 사이 지원을 늘린 자리가 셋.** superpowers는 6.2.0의 11개 하니스가
  6.3.0에서 14개가 되며 Grok Build가 들어왔다(`grok plugin install
  superpowers@xai-official --trust`). ponytail도 `grok plugin install
  DietrichGebert/ponytail --trust`가 있어 "플러그인 기구가 없습니다"가 거짓이었다
  — 맞는 사유는 사용자 스코프다. GSD는 1.9.1에서 1.10.0이 되며 `--kilo`가 생겼다.
- **`--kilo`가 우리 Kilo Code와 같은 제품인지 오래 미확인이었다.**
  `--kilo --local`이 만든 `.kilo/skills/` 71개를 설치된 Kilo Code
  (@kilocode/cli 7.3.45)가 전부 읽는 것을 실측해 해소했다.
- **`definePlugin`의 기본 사유가 검증을 우회하고 있었다.** `unsupported`를
  넘기지 않으면 9개 CLI에 일괄로 "Claude Code 전용 플러그인"이 붙는데, ECC·
  Understand Anything·Matt Pocock 셋이 그 경로로 무검증 통과했고 셋 다 거짓이었다.
  ECC는 `codex plugin add ecc@ecc` 네이티브 지원에 `install.sh --target`으로
  Gemini(`.gemini/`)·Kimi(`.kimi-code/`)를 프로젝트 로컬로 설치한다. Understand
  Anything은 Copilot CLI 플러그인 직접 설치까지 있다. Matt Pocock은 상류가
  `npx skills add`(우리가 쓰는 바로 그 레지스트리 경로)를 안내한다.
- **셋의 진짜 사유를 명시했다.** ECC는 codex만 활성 `CODEX_HOME` 하나뿐이라
  프로젝트 스코프가 없고, 나머지는 skills/에 284개가 들어 있어 공유 디렉터리를
  덮는 것이 이유다. Understand Anything은 install.sh도 copilot 플러그인도 사용자
  스코프다. Matt Pocock은 상류가 없어서가 아니라 우리가 플러그인 쪽을 골라서다.
- **폴백을 다시 밟으면 테스트가 막는다.** 실제 항목이
  `item.unsupported.claudePlugin`·`claudeSkill`을 쓰면 실패한다. 두 키는
  `definePlugin`·`defineSkill`의 계약이라 남기되, 항목이 상류 확인 없이 그 위에
  얹히는 길만 끊었다.

정확했던 판정은 그대로 뒀다 — gstack의 `--host`(codex·opencode·kiro), impeccable의
지원 도구 목록, bkit의 별도 배포판, GSD의 `--gemini`다. `--gemini --local`이
2026-06-18 종료 안내만 찍고 파일을 하나도 만들지 않는 것도 실측으로 확인했다.

- **근거 없이 "추정"이라 적어 둔 자리도 하나 지웠다.** bkit의 Gemini판을 두고
  "Antigravity 승계 추정"이라 했는데 근거가 없었다 — bkit-gemini는 v2.0.7까지
  Gemini CLI 확장 그대로이고 README에 Antigravity가 한 번도 나오지 않는다.
  대신 실측한 사실만 적는다: 최종 푸시가 2026-05-20이라 Gemini CLI 종료
  이후로는 갱신이 없다.

오래된 수치도 함께 맞췄다 — ECC 281개 → 284개, Matt Pocock 22종 → 35종이다.

## Diagram Design 스킬 항목 (2026-08-15, 1.11.0)

**디자인 감각 그룹의 세 항목은 모두 화면을 다뤘고, 그림을 다루는 자리는
비어 있었다.** 아키텍처도·플로차트·시퀀스도는 여전히 Mermaid 기본 스킨으로
나가, 발표 자료에 붙이는 순간 브랜드와 따로 놀았다.

- **`skill.diagram-design`** — 다이어그램 27종을 자체 완결형 HTML(인라인 SVG)로
  그린다. `.drawio`·`.mmd` 원본을 받아 같은 규칙으로 다시 그리는 경로와,
  웹사이트 URL에서 브랜드 색·폰트를 뽑아 `references/style-guide.md`를
  덮어쓰는 온보딩 경로가 함께 있다.
- **배선은 한 줄도 새로 만들지 않았다.** 상류 배치가
  `skills/diagram-design/SKILL.md`라 기존 레지스트리 경로가 그대로 읽는다.
  SKILL.md의 `name`도 디렉터리 이름과 같아, `skill.taste`가 밟던 frontmatter
  폴백을 거치지 않는다.
- **상류는 `.claude-plugin`·`.codex-plugin` 매니페스트도 함께 둔다.** 그 경로만
  주는 것은 `commands/` 세 개(`/export-diagram`·`/import-drawio`·
  `/import-mermaid`)인데, 본문을 `skills/…/references/`에 위임하는 얇은
  래퍼다 — 규칙의 알맹이는 공유 스킬 쪽에 전부 온다. 대신 CLI별 디렉터리를
  피하고 10개 CLI가 한 번에 본다.
- **실제 설치·제거로 147개 파일이 오가는 것을 확인했다** (SKILL.md 1 + assets
  104 + references 39 + scripts 3). 본문만 오고 참조가 빠지면 설치는 성공으로
  보이면서 규칙의 알맹이가 없다.

한글로 쓸 때 두 가지가 걸린다. 기본 폰트(Instrument Serif·Geist·Geist Mono)에
한글 글리프가 없어 라벨이 대체 폰트로 떨어지므로 `references/style-guide.md`의
폰트 스택을 바꿔야 하고, PNG 내보내기는 `pip install playwright` +
`playwright install chromium`이 따로 필요하다. 스킬은 이 둘을 자동으로
설치하지 않고 안내만 하고 멈춘다.

항목 파일 하나가 늘어 발행 파일은 140개에서 141개가 된다.

## 1.10.0에서 끊긴 출처 증명을 잇는다 (2026-08-14, 1.10.1)

**1.10.0은 워크플로를 거치지 않고 로컬에서 발행됐다.** `--provenance`는 CI의
OIDC 토큰이 있어야 붙으므로 1.6.0부터 이어지던 출처 증명이 그 한 버전에서
끊겼다. npm은 이미 올라간 버전을 다시 올리지 못해 1.10.0 자체는 고칠 수 없다.

- **발행은 태그가 시킨다.** `v`로 시작하는 태그를 밀면 워크플로가 검사부터
  발행까지 하므로, 손으로 `npm publish`를 부르면 그 경로를 건너뛰게 된다.
  실제로 1.10.0은 손으로 먼저 올라갔고, 뒤따라 돈 워크플로는 같은 버전을
  다시 올리지 못해 실패했다.
- **`npm pack --dry-run --json`의 두 형식을 함께 읽는다.** npm 12부터 결과가
  배열이 아니라 패키지 이름을 키로 둔 객체다. 배열만 가정한 검사가 undefined를
  잡아 tarball 검증 10건이 통째로 실패했다 — 발행물이 아니라 검사 쪽이
  뒤처진 것이다.
- **이 수정은 패키지에 실리지 않는다.** `files`가 `install.mjs`, `lib/`,
  `README.md`, `LICENSE`뿐이라 `test/`는 발행 대상이 아니다.

`1.10.1`은 1.10.0과 같은 140 파일로 발행된다. 내용은 그대로이고 출처 증명만
붙는다.

## Hallmark 스킬 항목 (2026-08-10, 1.10.0)

**디자인 감각 그룹에는 두 항목뿐이었고, 둘 다 "새로 만든다"에 서 있었다.**
`plugin.impeccable`은 디자인 언어를, `skill.taste`는 랜딩 페이지를 맡는다.
이미 있는 화면을 점수 매기거나 구조째 다시 짜는 자리는 비어 있었다.

- **`skill.hallmark`** — 동사가 넷이다. 기본은 신규 제작이고, `audit`은 편집
  없이 안티패턴 점수만 매기며, `redesign`은 카피·IA·브랜드를 남긴 채 구조를
  갈아엎고, `study`는 참고 화면이나 URL에서 디자인 DNA를 뽑는다. 테마 21종과
  슬롭 테스트 57종을 거친다.
- **`study`는 이식 가능한 `design.md`도 낸다** — 요청했을 때만이다.
  DESIGN.MD 탭이 이미 발표된 브랜드 문서를 `design-md/<제공자>/<이름>/DESIGN.md`로
  받아 오는 것과 방향이 반대다: 이쪽은 사용자가 고른 참고 화면에서 뽑아
  프로젝트 루트에 쓴다. 형식은 Hallmark 자체 규약이라 탭이 받아 오는 문서와
  섞이지 않는다.
- **배선은 한 줄도 새로 만들지 않았다.** 상류가 `skills/hallmark/SKILL.md`
  배치라 기존 레지스트리 경로(`npx skills add … --agent universal --copy`)가
  `.agents/skills/hallmark`에 그대로 놓는다.
- **`SKILL.md`의 name이 디렉터리 이름과 같다** — `skill.taste`가 어긋났던
  지점이라 확인했다. frontmatter 폴백을 밟지 않고 이름만으로 잡힌다.
- **`references/`의 106개 파일까지 통째로 복사된다**(2026-08-10 실측).
  스킬 본문만 오고 참조가 빠지면 설치는 성공으로 보이면서 규칙의 알맹이가
  통째로 없다 — 실제 설치·제거를 한 번씩 돌려 확인했다.
- **상류는 Cursor·Codex 경로도 안내하지만 CLI별 디렉터리다**(`.cursor/rules`,
  `~/.codex/skills`). 공유 경로 하나가 10개를 함께 덮으므로 그쪽이 좁지 않다 —
  `supports`는 전체 CLI다.

`1.10.0`은 140 파일로 발행된다 — 1.9.0의 139에 항목 파일 하나가 늘었다.

## 문서를 영어와 한국어로 나눈다 (2026-08-03, 1.9.0)

**화면과 로그는 1.2.0에서 전부 번역해 두고, 정작 그 도구를 설명하는 문서는
한국어 전용이었다.** 영어로 첫 화면을 통과한 사용자가 바로 다음에서 막힌
셈이다 — npm 페이지의 링크를 따라와도 읽을 것이 없었다.

- **기본 이름은 영문판이 갖는다.** `AgentSetup-README.md`와
  `AgentSetup-README-CHANGES.md`가 영문이고, 한글판에 `.ko.md`를 붙였다.
  저장소가 이미 영어를 기준 언어로 정했고(카탈로그의 원본이 영어다), 발행된
  패키지 페이지의 링크가 그 두 이름을 가리키므로 파일을 옮기면 저장소 밖에서
  깨진다.
- **링크는 문서의 언어를 따라간다.** 영문 사용법은 영문 변경 이력으로,
  한글 사용법은 한글 변경 이력으로 잇는다. 언어를 바꾸는 링크만 문서마다
  머리에 한 줄로 두었다 — 본문 어디에서도 읽던 언어가 갈리지 않는다.
- **루트 `README.md`와 `agent-installer/README.md`도 절의 언어에 맞췄다.**
  후자는 한 파일 안에 영문 절과 한국어 절이 함께 있어 같은 링크가 두 번
  나오는데, 지금까지 양쪽 모두 한국어 문서를 가리키고 있었다. 두 곳에 빠져
  있던 변경 이력 링크도 함께 더했다.
- **영문판에 남긴 한국어는 하나뿐이다.** 1.8.0 항목이 설명하는 폭 계산 버그의
  대상 문자열 `'미리보기'`다 — 8칸짜리 한글이 폭 7의 열에서 잘렸다는 것이
  사실 자체라, 영어로 바꾸면 설명이 성립하지 않는다.

`1.9.0`은 1.8.0과 같은 139 파일로 발행된다. 나뉜 문서는 저장소에만 있고,
패키지에 실리는 변화는 `agent-installer/README.md`의 링크뿐이다.

## 나가는 키를 만들고, 커밋 템플릿 선택을 라디오로 그린다 (2026-08-02, 1.8.0)

**화면이 두 가지를 말하지 않고 있었다: 어떻게 나가는지, 그리고 두 언어판이
서로를 배제한다는 사실.** 종료는 `Ctrl+C`(중단)와 `Esc`(최대 세 번) 둘뿐이라
"나가는 키"로 배울 만한 것이 없었고, 커밋 템플릿의 두 판은 대괄호
체크박스로 그려져 "둘 다 켤 수 있다"고 말하고 있었다.

- **`Ctrl+Q`가 종료 전용 키다.** 검색칸·목록 어느 포커스에서도, 제출 검토
  화면에서도 한 번에 나간다. 글자 `q`를 쓰지 않은 이유는 `Ctrl+F`·`Ctrl+D`와
  같다 — 목록에서 아무 글자나 누르면 검색칸으로 올라간다. raw 모드가 터미널의
  흐름 제어(`Ctrl+S`/`Ctrl+Q`)를 꺼 두므로 가로채이지 않는다.
- **종료 안내는 힌트 줄 오른쪽 끝에 고정된다.** 나머지 힌트는 좁은 터미널에서
  뒤쪽부터 잘려 나가는데, 하필 그때 가장 절실한 것이 "여기서 어떻게
  빠져나가나"다 — 잘려도 되는 안내와 절대 사라지면 안 되는 안내를 한 줄에
  이어 붙여 두면 늘 후자가 먼저 사라진다. 상태 메시지가 힌트를 대신할 때도
  이 자리는 남는다. 24칸까지 검증한다.
- **배타 항목은 라디오로 그린다.** `[ ]`는 "여러 개 고를 수 있다"는 보편적
  신호라 한 파일에 한 벌만 놓이는 항목에는 거짓말이 된다. `( )`·`(×)`로
  바꿨다. 안쪽 글자는 그대로 둔다 — `●`·`•`는 동아시아 폭이 모호해 터미널에
  따라 두 칸으로 그려져 열을 민다.
- **그룹 헤더가 대상 파일과 규칙을 함께 말한다.** `커밋 메시지 템플릿 ·
  .gitmessage.txt · 하나만 고릅니다`. 예전에는 "작업 방식" 아래에 놓여 무엇을
  고르는 자리인지 헤더가 아무것도 알려 주지 않았다. 라벨도 가르는 낱말을 앞에
  뒀다(`English commit template`).
- **형제가 꺼지면 상태줄이 알린다.** 체크가 조용히 뒤집히면 사용자는 자기가
  잘못 눌렀다고 읽는다 — 검색으로 형제가 화면 밖에 있으면 무슨 일이
  일어났는지 볼 수조차 없었다.
- **대상 파일을 상세 패널과 목록이 함께 보인다.** 평평한 `--list`에는 그룹
  헤더가 없어 무엇을 건드리는지 알 길이 없었고 `.gitmessage`로 검색해도
  걸리지 않았다.
- **상세 패널 라벨 열의 잘림을 고쳤다(회귀).** 폭 계산이 '배선'·'미배선'만
  재고 있어, 한국어의 '미리보기'(8칸)가 폭 7의 열에서 `미리…`로 잘렸다.
  `pad`는 넘치는 글을 버리므로 조용히 사라진다. 이제 그 열에 놓이는 라벨
  전부에서 폭을 뽑는다.

`1.8.0`은 1.7.0과 같은 139 파일로 발행된다 — 새 파일 없이 화면과 문구만 바뀌었다.

## 커밋 메시지 템플릿을 TUI에서 함께 배포한다 (2026-08-02, 1.7.0)

**저장소 규약 가운데 커밋 메시지 템플릿만 손으로 나눠 쓰고 있었다.**
`AGENTS.md`도 `.agents/skills`도 부트스트랩이 배선하는데, 팀이 실제로 매일
보는 `.gitmessage.txt`는 누군가 복사해 주고 `git config`를 각자 걸어야 했다.
이제 설치기가 다른 항목과 같은 방식으로 배포한다 — 스캔으로 판정하고,
체크로 설치하고, 해제로 제거한다.

- **CONFIG 탭과 `config.gitmessage.en`·`config.gitmessage.ko`.** 고른 언어판을
  저장소 루트에 쓰고 `git config --local commit.template`이 그것을 가리키게
  한다. 판정은 파일 내용과 저장소 설정을 함께 본다 — 파일만 놓이고 설정이
  비어 있으면 템플릿이 한 번도 뜨지 않으므로 `일부 설치됨`으로 찍고, 체크를
  유지한 채 다시 제출하면 설정만 채운다. `--local`을 명시해 전역 `~/.gitconfig`의
  같은 값이 이 저장소를 설치된 것처럼 보이게 하지 않는다.
- **두 언어판은 서로를 배제한다.** 대상 파일이 하나뿐이라 둘을 함께 켜면
  나중 것이 앞선 것을 조용히 덮어쓴다 — 화면의 체크 두 개가 디스크의 한
  파일을 가리키는 거짓말이 된다. 하나를 켜면 형제가 꺼지고(검색으로 가려진
  형제까지), `Ctrl+A`는 묶음에서 하나만 켜되 이미 고른 판을 이기지 않는다.
  `--set`에 둘 다 주면 어느 쪽을 원했는지 되묻는 오류로 끝난다.
- **손으로 쓴 템플릿은 덮지 않는다.** 이 도구가 쓴 두 판 사이의 전환만
  덮어쓰기로 보고, 그 밖의 내용이 이미 있으면 거절한다 — 부트스트랩의
  "기존 설정 파일을 덮어쓰지 않는다"와 같은 규칙이다. 제거도 대칭이다:
  내용이 내 판일 때만 파일을 지우고, `commit.template`이 남의 값을 가리키면
  건드리지 않는다. 언어를 바꿀 때 `[en 설치 → ko 제거]` 순서로 돌아도 방금
  쓴 파일이 날아가지 않는 근거가 이 규칙이다.
- **CLI 커버리지 표시가 없다.** 이 항목은 CLI 배선이 아니라 저장소 규약이라
  "10개 중 몇 개"라는 물음 자체가 성립하지 않는다 — 힌트의 커버리지 줄,
  상세 패널의 배선표, CLI 필터가 모두 이 항목을 건너뛴다.
- **항목 라벨 폭을 테스트가 지킨다.** 라벨 자리는 24칸이고 넘치면 조용히
  잘린다 — 하필 잘리는 자리가 항목을 가르는 꼬리표(`…(Englis…`)일 수 있어
  눈으로만 보면 놓친다.

`1.7.0`은 139 파일로 발행된다.

## 미배선 사유를 상류 검증대로 적는다 (2026-08-02, 1.6.0)

**일괄 "Claude Code 전용" 사유가 다섯 항목에서 거짓 정보였다.** superpowers·
bkit·impeccable·gstack·GSD의 상류를 1차 자료(README·설치 스크립트·npm
tarball·로컬 설치본)로 검증한 결과, 다섯 도구 모두 Claude 밖 CLI를 지원한다 —
배선이 Claude뿐인 것은 사실이지만, 그 사유가 "전용"이라고 말하면 상류가
지원하는 CLI에서 거짓이 된다.

- **`definePlugin`·`defineSkill`이 항목별 미배선 사유를 받는다.** 넘긴 CLI만
  덮고 나머지는 기존 일괄 사유로 채운다 — ponytail이 손으로 하던 패턴의
  공식화라 안 넘긴 항목은 그대로다.
- **다섯 항목의 사유를 CLI별로 정밀화.** superpowers는 하니스별 별도 설치
  5개 CLI, bkit은 별도 배포판(bkit-codex·bkit-gemini) 2개, impeccable은
  "상류는 지원하나 npx 설치가 공유 `.agents/skills` 연결을 끊어 배선하지
  않음" 6개, gstack은 `./setup --host` 3개, GSD는 런타임 플래그 4개.
  상류에 경로가 없는 CLI는 "공식 설치 경로 없음"으로 구분한다.
- **Gemini CLI → Antigravity 승계를 반영.** Google이 2026-06-18 Gemini CLI를
  종료하고 Antigravity CLI를 공식 후계로 지정했다. GSD의 gemini 사유는
  "상류가 제거(--antigravity로 승계)"로, bkit-gemini는 승계 추정으로 적었다.
  Antigravity는 CLI 목록에 없으므로 superpowers·GSD의 note에 명시했다.
- **확장 시 함정을 주석으로 고정.** GSD `--uninstall`은 런타임 플래그가 없으면
  기본값 claude를 지운다. gstack README의 `--host cursor`·`slate`는 setup이
  거부한다(exit 1). impeccable의 Junction 파괴는 버그가 아니라 설계다
  (`isInProjectProviderLink`).

`1.6.0`은 136 파일로 발행된다.

## 상세 패널과 실시간 진행 바 (2026-08-02, 1.5.0)

**목록 한 줄에 우겨넣던 정보를 상세 패널로 내리고, 적용이 얼마나 남았는지
보이게 한다.** 80칸 터미널에서 힌트 한 줄에 상태·CLI 커버리지·미배선 사유까지
이어 붙이면 뒤쪽이 통째로 잘렸다. 적용 중에는 화면이 몇 분이고 멈춘 것처럼
보였다 — 실제로는 외부 명령이 순서대로 돌고 있었지만 알 길이 없었다.

- **목록 아래 상세 패널.** 커서 항목의 전문을 여러 줄로 편다 — 배선된
  CLI(MCP는 설정 파일 경로까지), 안 된 CLI와 사유(같은 사유는 하나로 묶는다),
  note·설명까지. 힌트 줄에는 상태와 `CLI n/10` 커버리지만 남긴다. 패널 높이는
  커서가 아니라 **터미널 크기로만** 정해진다 — 커서를 옮길 때마다 높이가
  바뀌면 목록이 출렁이기 때문이다. 지면이 모자라면 패널은 통째로 빠진다.
  `Ctrl+D`로 전체 화면까지 펼친다.
- **CLI 필터로 양방향 확인.** `Ctrl+F`/`Ctrl+B`가 CLI를 순환하며 그 CLI에
  배선되지 않는 항목을 목록에서 통째로 뺀다. 상세 패널이 "이 항목이 어디에
  배선되나"를 보여 준다면, 필터는 반대 방향에서 "이 CLI에서 뭐가 되나"에
  답한다. 글자 키(`c`·`d`)를 쓰지 않은 것은 의도적이다 — 목록 포커스에서
  아무 글자나 누르면 검색칸으로 올라가므로, `c`를 필터에 배정하면 `codex`를
  검색어로 칠 수 없게 된다.
- **외부 명령 실행을 비동기로 바꿔 진행 바를 그린다.** 적용 중에도 alt 화면을
  유지한 채 100ms마다 다시 그린다 — 지금 실행 중인 항목·명령·경과 시간·
  `완료/전체` 개수가 실시간으로 갱신된다. 명령 실행이 동기였을 때는 이벤트
  루프가 막혀 화면을 다시 그릴 수 없었다.
- **`Ctrl+C`는 항목 경계에서만 멈춘다.** 중단은 요청일 뿐이다 — 지금 실행
  중인 항목은 끝까지 마친 뒤에야 멈춘다. 패키지 설치나 파일 쓰기를 명령
  중간에 죽이면 반쯤 설치된 상태가 남기 때문이다. 아직 시작하지 않은 항목은
  "건너뜀"으로 표시된다. 건너뜀은 실패로 세지 않는다 — 실패 집계와 종료
  코드 모두에서 제외된다. 의도적으로 멈춘 것과 잘못된 것은 다르기 때문이다.
- **비대화형과 CI는 평문으로.** `--set`과 파이프 입력에서는 바 대신 항목마다
  한 줄씩 진행을 흘린다 — ANSI 제어 문자로 로그를 더럽히지 않기 위해서다.
  부트스트랩은 동기 파일 작업이라 바 대신 로그 줄마다 `[n/총계]` 단계 번호를
  붙인다.

`1.5.0`은 136 파일로 발행된다.

## 동봉 번들의 상류 고지 (2026-08-01, 1.4.0)

**MIT를 지키는 데 빠져 있던 한 조각을 채운다.** 오프라인 설치를 위해 담는
DESIGN.md 74개는 [awesome-design-md](https://github.com/VoltAgent/awesome-design-md)의
사본이고 상류는 MIT다. MIT는 재배포를 허용하되 **사본에** 저작권 고지와 허가
문구를 함께 담을 것을 요구하는데, 지금까지 패키지에는 README 본문의 출처 링크
한 줄뿐이었다. 74개 전량은 substantial portion이 명백하므로 고지가 필요하다.

- **`cache/awesome-design-md/LICENSE.md`.** 상류 `LICENSE` 원문을 그대로 담고,
  위에 출처와 "원문을 고치지 않는다"를 적었다. 파일 이름이 `LICENSE`가 아닌
  이유는 발행물 검사가 최상위 `LICENSE` 하나만 확장자 없는 파일로 허용하기
  때문이다 — 요건을 채우는 것은 이름이 아니라 담긴 내용이다.
- **pack 검사가 지킨다.** 파일이 tarball에 실리는지, 그리고 저작권 고지·허가
  문구·출처 링크가 실제로 들어 있는지를 함께 본다. 링크 한 줄이나 빈 파일로는
  통과하지 못한다 — 조용히 빠지면 발행 자체가 조건을 어기게 된다.
- **번들 재생성이 고지를 흘리지 않게 한다.** `refresh-bundle`이 상류 `LICENSE`를
  받아 우리 고지와 대조하고, 어긋나면 알린다. 자동으로 덮어쓰지는 않는다 —
  고지에는 우리가 쓴 출처 설명이 함께 있어 원문으로 갈아치우면 맥락이 사라지고,
  라이선스가 바뀌는 것은 사람이 보고 판단할 일이다.

파일 자체에는 로고·폰트 같은 자산이 없다. 색상 hex와 산문 분석이며, 본문이
오히려 "이 서체는 독점이니 오픈소스로 대체하라"고 적고 있다.

`1.4.0`은 134 파일로 발행된다.

## 항목 6종 추가와 성격별 그룹핑 (2026-08-01, 1.3.0)

**고를 때 보이는 분류를 "무엇으로 설치되는가"에서 "무엇을 해 주는가"로 바꿨다.**
탭은 PLUGIN·MCP·SKILL, 즉 설치 기구다. 그런데 같은 탭 안에 토큰을 아끼는 것과
디자인을 봐 주는 것이 나란히 있어서, 고를 때 비교가 되지 않았다. 탭 안쪽에
성격 헤더를 붙인다 — **토큰 절감 · 코드 이해 · 디자인 감각 · 작업 방식 ·
외부 서비스** 순이다. design.md가 이미 쓰던 그룹 기구를 그대로 얹었으므로
렌더러는 손대지 않았다.

### 미지원 CLI를 고르기 **전에** 보이게

지금까지 미지원 사유는 **MCP 항목에서만** 나왔다. 그래서 CLI 두 개에만
들어가는 플러그인(`plugin.ponytail`)이 나머지 여덟 개를 화면에 한 글자도 알리지
않았다 — 고를 때 알 방법이 없었고, 적용한 뒤에야 드러났다.

- **`CLI n/10`을 상태 바로 뒤에 둔다.** 힌트 끝은 좁은 터미널에서 잘려 나가는데,
  하필 그때가 "이 항목이 내가 쓰는 CLI에서 되나"를 가장 알고 싶은 순간이다.
  **전부 지원할 때도 찍는다** — 표시가 없는 것과 `10/10`은 뜻이 다르다. 없으면
  "빠뜨린 것"과 "전부 되는 것"을 화면에서 가를 수 없다.
- **사유는 카테고리와 무관하게 나온다.** 같은 사유의 CLI는 하나로 묶어
  `미배선 9곳: codex·gemini·… — Claude Code 전용 플러그인`처럼 한 번만 적는다.
  사유가 둘 이상이면 갈래가 그대로 보인다. 아홉 번 반복하면 줄만 길어지고
  "무엇이 왜 빠졌는가"는 오히려 묻힌다.
- **제출 직전 검토 화면에도 붙인다.** 되돌릴 수 있는 마지막 지점이다. 단
  전부 지원하는 항목은 조용히 둔다 — 경고가 흔해지면 아무도 읽지 않는다.

### 스킬 레지스트리 경로 — 한 번 설치로 10개 CLI

`npx skills add`(vercel-labs/skills)의 `--agent universal` 프로젝트 경로가
**`.agents/skills`**다. 이 저장소가 이미 공유 스킬 자리로 쓰는 그 디렉터리다.
Claude·Kiro·Grok은 부트스트랩이 만든 Junction으로, 나머지는 그 경로를
네이티브로 읽으므로 **한 번 설치하면 10개가 함께 본다.** `--copy`로 실물을
남긴다 — 커밋해서 팀과 나누는 자리라 링크는 클론 뒤 깨진다.

- **`skill.caveman`** — 원시인 말투로 출력 토큰을 줄인다. 코드·오류는 그대로.
- **`skill.taste`** — 안티슬롭 프런트엔드 스킬. 저장소 폴더 이름은
  `taste-skill`인데 `SKILL.md`의 name은 `design-taste-frontend`다. 레지스트리는
  name으로 고르므로 **디렉터리 이름만 보고 판정하면 설치해 놓고도 계속
  '미설치'로 읽힌다** — frontmatter까지 읽어 찾는다.
- **`skill.karpathy`** — 과설계와 모호한 완료 기준을 줄이는 행동 지침.

레지스트리의 `remove`는 `--agent universal`에서 **"Done!"을 찍고도 디렉터리를
남긴다**(실측). 그래서 제거는 명령 결과와 무관하게 남은 디렉터리를 우리가
지운다. 폴백이 없으면 제거가 성공으로 보이고 다음 스캔에서 되살아난 것처럼
읽힌다.

### 플러그인으로 넣은 3종과 그 이유

- **`plugin.ecc`** — ECC의 `skills/`에는 281개가 들어 있다. `--skill` 없이
  레지스트리로 넣으면 공유 스킬 디렉터리를 통째로 덮는다. 프로필 관리는
  상류에 맡기고 플러그인으로 설치한다.
- **`plugin.impeccable`** — 상류의 멀티 CLI 경로
  (`npx impeccable install --providers=… --scope=project`)는 **쓰지 않는다.**
  실측 결과 그 명령이 `.claude/skills`를 실제 디렉터리로 갈아치워 부트스트랩이
  만든 `.agents/skills` Junction을 끊는다 — 공유 스킬이 전부 Claude Code
  화면에서 사라진다. 게다가 `--providers`와 `--scope`를 함께 주지 않으면
  대화형으로 묻고, 비TTY에서는 조용히 **global**을 골라 홈에 설치한다.
- **`plugin.understand-anything`** — 다른 CLI용 `install.sh`는
  `~/.understand-anything`에 클론하고 홈에 링크를 건다. 사용자 스코프라
  이 저장소의 항목이 될 수 없다.

`caveman-code`는 항목으로 넣지 않았다. 스킬이나 설정이 아니라 `npm install -g`로
설치하는 **독립 터미널 에이전트**다 — 저장소 안에 배선할 대상이 없다.

### Node 20에서 테스트가 한 개도 돌지 않고 있었다

발행 워크플로를 처음 돌려 보고 드러났다. `node --test "test/*.test.mjs"`의
**글로브 확장은 Node 21+ 기능**이라, 하한으로 선언한 20에서는 리터럴 경로로
취급돼 `Could not find`로 끝난다. 테스트가 실패한 게 아니라 **하나도 실행되지
않았다.** 관례 탐색(`node --test`)으로 바꾼다 — 18부터 모든 판에서 같게 돈다.

그렇게 20에서 처음 돌려 보니 의존성 통합 테스트가 전제부터 무너져 있었다.
**Windows의 Node 20 `cpSync`는 filter에 확장 길이 경로(`\\?\D:\…`)를 넘긴다.**
`relative()`가 `PKG_ROOT`와 관계를 세우지 못해 절대 경로가 돌아오고, 첫 구간이
`\\?\D:`가 되어 어떤 제외도 걸리지 않는다. `node_modules`가 통째로 복사되어
"의존성이 없는 트리"가 아니게 되고, 시험 대상이 사라진 채 통과했다. 접두사를
떼고 비교하며, **전제 자체를 단언으로 못 박았다** — 제외가 다시 깨지면 그
자리에서 실패한다.

세 번째는 리눅스에서 드러났다. `parseDirSpec` 검사가 `D:\a=b\c`를 쓰고 있었는데,
역슬래시는 **Windows에서만** 구분자다. POSIX에서 그 문자열은 구분자가 하나도 없는
파일 이름이라 `basename`이 통째로 돌아오는 것이 정상인데, 테스트가 그것을 실패로
읽었다. 검증 대상은 "id 자리에 구분자가 있으면 id로 보지 않는다"이므로 슬래시
경로로 시험하고, 역슬래시 사례만 Windows에서 따로 본다. 코드는 두 판 모두에서
처음부터 옳았다 — 판을 가린 것은 테스트였다.

`1.3.0`은 133 파일로 발행된다.

## 토큰 절감 도구 3종을 저장소 범위로 (2026-08-01, 1.3.0)

**같은 도구를 사용자 스코프가 아니라 저장소 범위로, 그리고 Claude Code
하나가 아니라 붙일 수 있는 CLI 전부에 배선한다.** Ponytail·Graphify·Headroom은
토큰이 새는 지점이 서로 다르다 — 차례로 모델이 **쓰는** 양, 찾느라 **읽는** 양,
실제로 **보내는** 양이다. 상류의 설치 안내는 셋 다 `--scope user`이거나
`~/.claude/skills`이고 Claude Code만 본다. 그러면 옆자리 동료의 세션은 그대로
샌다.

- **`mcp.graphify`·`mcp.headroom` — 10개 CLI 프로젝트 설정에 동시 등록.**
  기존 MCP 항목과 같은 경로를 그대로 탄다. `headroom`은 상류가 배포하는
  `server.json`과 같은 계약(`headroom mcp serve`)으로 넣고, `graphify-mcp`는
  인자 없이 실행 디렉터리의 `graphify-out/graph.json`을 읽으므로 그래프까지
  저장소 안에 남는다.
- **`plugin.ponytail` — Claude Code와 OpenCode 두 곳.** Claude Code는 기존
  플러그인 항목과 같이 `--scope project`로 설치하고 실패하면
  `.claude/settings.json`에 기록한다. OpenCode는 `opencode.jsonc`의 `plugin`
  배열에 항목 하나를 **덧붙인다** — 이 저장소에서 배열을 건드리는 코드는
  여기뿐이라, 기존 항목 보존·멱등·`plugin`이 배열이 아닐 때 거부를 검사로
  못 박았다. 통째로 덮어쓰면 사용자가 적어 둔 설정이 조용히 사라진다.
- **바이너리는 설치하지 않는다.** 두 MCP 항목은 `graphify-mcp`·`headroom`이
  PATH에 있다고 가정하고, 없으면 항목 note가 `uv tool install` 명령을 보여
  준다. `mcp.codebase-memory`와 같은 규칙이다 — 설치기는 배선만 한다.
- **프록시(`headroom wrap claude`)는 항목이 아니다.** 저장소 설정에 담을 것이
  없는 실행 방식이라 note로만 안내한다.

나머지 8개 CLI에는 Ponytail을 배선하지 않는다. Codex·Copilot·Gemini는 상류
설치 경로가 있지만 전부 사용자 스코프이고, 나머지는 플러그인 기구 자체가 없어
규칙을 `AGENTS.md`에 옮겨 적어야 한다. 둘 다 항목의 미지원 사유로 화면에
적어 둔다 — 조용히 빠지는 것보다 이유가 보이는 편이 낫다.

## 다국어 지원 (2026-07-31, 1.2.0)

**한국어를 모르면 첫 화면에서 막히던 것을 고쳤다.** npm에 발행했지만 사용자에게
보이는 문자열 약 289곳이 전부 한국어였다. `npx @rch4com/agent-setup --help`의
첫 줄을 읽을 수 없으면 그 뒤는 없다.

- **영어가 기준 언어다.** 모든 키의 원본이 영어 카탈로그이고 한국어가 두
  번째다. 이번 실행의 언어는 `--lang <en|ko>` → `AGENT_SETUP_LANG` → 설치
  기록의 `lang` → OS 감지 → `en` 순으로 정해지며 앞이 이긴다. 지원하지 않는
  값은 조용히 건너뛰지만 `--lang`으로 **명시한** 값만은 거부한다 — 사용자가
  적어 넣은 것이 조용히 무시되면 안 된다.
- **번역 범위는 사용자에게 보이는 전부.** `--help` 5종, TUI, 부트스트랩·설치
  로그, `status`·`update` 출력, 오류 메시지.
- **전역 싱글턴을 두지 않는다.** 로케일을 확정한 뒤 `t`를 만들어 이미 있던 옵션
  주머니에 얹어 내린다. 그래야 순수 리듀서(`state.mjs`)가 계속 아무것도 import
  하지 않고, 테스트가 파일 병렬로 돌아도 로케일이 서로를 오염시키지 않는다.
  **새 의존성은 0개**다 — `lib/i18n/`은 아무것도 import 하지 않는 잎 모듈이라
  `bootstrap.isolation.test.mjs`가 이 불변식을 그대로 지킨다.
- **언어는 대화형 화면 첫 행에서 Enter로 순환한다.** 팝업을 따로 두지 않았다.
  읽을 수 없는 언어에 갇혀도 Enter만 반복하면 빠져나온다. 고른 값은 즉시
  `.agent-kit/agent-setup.json`의 `lang`에 저장되어 다음 실행에 이어지고,
  기록이 없으면 새로 만든다. 쓰기가 실패해도 화면을 죽이지 않는다 — 언어는
  부수적 설정인데 여기서 죽으면 설치기 자체를 못 쓴다.
- **기록 형식 버전은 1을 유지한다.** `lang`은 선택 필드 추가라 구버전 도구가
  읽어도 무시할 뿐이다. 올렸다면 기존 기록을 가진 저장소가 전부 막혔다.
- **옵션 주머니가 닿지 않는 곳은 `LocalizedError`.** 저장소 탐지와 기록 읽기
  오류는 로케일이 정해지기 *전에* 던져질 수 있다. 생성 시 영어로 `.message`를
  채워 스택 트레이스를 살리고, 진입점 한 곳이 `.key`를 활성 로케일로 다시
  렌더한다.
- **섹션·그룹을 표시 문자열에서 id로 갈랐다.** `SECTION_ORDER`가 정렬 키이자 탭
  이름이자 상태의 원소였으므로 번역하면 정렬이 깨졌다. 검색어에는 id·영어
  라벨·현재 언어 라벨을 함께 넣어 한국어 화면에서도 `plugin`으로 찾힌다.
- **런처 오류 문구만 영·한 병기로 예외를 두었다.** Node가 없을 때 찍히는 줄이라
  i18n 기계장치가 아예 돌지 못한다. `setup-agents.ps1`에는 `-Lang`을 더했다 —
  `.sh`는 `"$@"`로 저절로 통하지만 `.ps1`은 명명 파라미터 방식이라 `--lang`이
  닿지 않았다.

주석과 커밋 메시지는 한국어를 유지한다. 유지보수자용이고 `.gitmessage.txt`가
한국어 본문을 요구한다. 76개 `DESIGN.md` 번들 본문도 공급자 원본이라 번역
대상이 아니다.

### 번역 누락을 검사로 못 박다

방향이 둘이다. 영어 로케일로 CLI 표면 전부를 돌려 출력에 한글이 하나도 없음을
단언하고(`i18n.en.test.mjs`), **그 반대** — 한국어 출력에 영어 문장이 남는 것 —
도 본다(`i18n.ko.test.mjs`). 뒤쪽을 아무도 보지 않는 동안 `writeRecord`의 영어
폴백이 한국어 출력 한가운데에서 한 줄을 영어로 찍고 있었다.

카탈로그 자체도 데이터로 검사한다. en·ko의 키 집합·`{자리}` 집합·값 타입이
같은지, 미지 키나 빠진 자리 값에 `t()`가 던지는지, 두 로케일 모두에서 행 라벨의
표시 폭이 `LABEL_WIDTH` 이하인지. 폭 상수는 베끼지 않고 `render.mjs`에서
import 한다 — 두 값이 따로 놀면 규칙이 조용히 무의미해진다.

`1.2.0`은 124 파일로 발행된다.

## 설치 기록과 갱신 (2026-07-30, 1.1.0)

**한 번 생성된 파일이 절대 갱신되지 않던 상태를 고쳤다.** `manifest.mjs`의
`files`는 "없을 때만 생성"이고 `blocks`는 마커가 없을 때만 덧붙였으므로,
템플릿이 개선되어도 기존 저장소에 전달될 길이 없었다.

- **설치 기록 `.agent-kit/agent-setup.json`.** 커밋 대상이며 배선 버전,
  고른 항목, 관리 파일별 해시를 담는다. 문서화된 "상태 파일이 없습니다"
  원칙이 둘로 갈렸다 — **스캔은 실제, 기록은 의도**다. 기록은 판정을
  대체하지 않고 재현성과 버전 고정을 더한다.
- **`update`.** 기록된 해시와 일치하는 파일만 최신 템플릿으로 옮기고,
  사용자가 고친 파일은 건드리지 않고 드리프트로 보고한다. 파일이 없으면
  생성하므로 새 도구 지원이 이 경로로 전달된다. `--force`는 드리프트까지
  덮어쓰지만 **워킹트리가 깨끗할 때만** 허용한다 — git이 유일한 되돌리기
  수단이다.
- **`status`.** 의도·실제·버전을 나란히 보여주고 `--json`으로 CI에서 쓸 수
  있다. 갱신 판정은 `update`와 같은 함수를 dry-run으로 불러 얻으므로 두
  명령이 다른 답을 낼 수 없다.
- **`bootstrap --adopt`.** 설치기를 복사해 쓰던 저장소를 기록 체계로
  끌어온다. 파일을 만들지 않고, **템플릿과 같은 파일만** 채택한다. 현재
  내용을 그대로 해시로 박으면 이미 고쳐 둔 파일이 "우리가 쓴 그대로"로
  위장되어 다음 `update`에 날아간다.
- **해시는 줄바꿈을 LF로 정규화한 뒤 계산한다.** `.gitattributes`가
  `text=auto`라 Windows 워킹트리는 CRLF다. 원시 바이트를 해시하면 그
  환경에서 모든 파일이 드리프트로 뜬다.
- **블록은 마커 사이만 교체한다.** `CLAUDE.md`·`GEMINI.md`에 사용자가 쓴
  주변 내용은 그대로 남는다.

기존 명령(`bootstrap`, `--list`, `--set`, `design`)은 그대로 동작한다.
버전 불일치는 보고만 하며, 중단시키는 엄격 검사는 명령 표면을 재편하는
다음 단계로 미뤘다 — 여기서 중단하면 기존 사용자의 실행이 죽는다.

### 발행물에서 이물질 제거

`1.1.0` 발행 로그에서 `lib/items/.omc/state/sessions/…/pre-tool-advisory-throttle.json`
이 tarball에 실려 있는 것을 발견해 제거했다. 로컬 도구가 만든 세션 상태
파일이며 `1.0.0`에도 들어갔다(116 파일 중 1개). 내용은 훅 스로틀 타임스탬프와
조언 문구뿐이라 비밀값은 없다.

원인은 **`package.json`의 `files`가 `.gitignore`보다 우선**한다는 것이다.
`.gitignore:435`의 `.omc/`가 git에서는 정상 작동해 추적되지 않았지만,
`files`에 `lib/`를 나열했으므로 npm은 그 아래 전부를 무조건 담았다.
`.npmignore`로도 막을 수 없다.

pack 검증 테스트가 최상위 경로만 보고 있어 `lib/` 하위에 낀 것을 놓쳤다.
두 가지를 더했다.

- 경로의 **어느 구간이든 `.`으로 시작하면** 실패
- `.mjs`·`.json`·`.md`와 `LICENSE` 외의 확장자가 있으면 실패

`1.1.0`은 119 파일로 발행된다.

## npm 발행 (2026-07-30)

파일을 복사하지 않고 쓸 수 있게 됐다. 설치기를 `@rch4com/agent-setup`으로
npm에 발행한다.

이름에 스코프가 붙은 이유는 **스코프 없는 `agent-setup`을 쓸 수 없어서**다.
npm은 유사 이름을 차단하고, `agent-setup`은 기존 패키지 `agentsetup`과
정규화하면 같아져 발행이 403으로 거부된다. `npm view agent-setup`이 404를
돌려주는 것만으로는 발행 가능을 확인할 수 없다 — 이 제한은 발행 시점에만
걸린다. `bin` 이름은 `agent-setup`으로 두었으므로 설치 후 실행 명령은 짧다.

- **`npx @rch4com/agent-setup bootstrap`으로 배선.** 기존 명령(`bootstrap`,
  `--list`, `--set`, `design`)이 그대로 동작한다. 이 단계에서 CLI 표면은
  바뀌지 않았다.
- **팀 저장소 커밋 대상에서 벤더링이 빠졌다.** `agent-installer/`와 런처 2개는
  선택 사항이 됐다. 오프라인 환경이나 커밋된 진입점이 필요하면 기존처럼
  함께 커밋하는 방식도 그대로 동작한다.
- **tarball 내용물을 테스트가 지킨다.** 발행은 되돌릴 수 없으므로 최상위 경로
  화이트리스트, `test/`·`scripts/` 누출 금지, DESIGN.md 번들 존재, 2MiB
  상한을 `npm pack --dry-run --json`으로 검사한다. 실측 tarball은 0.58MB라
  76개 DESIGN.md 번들을 그대로 동봉한다.
- **MIT 라이선스 추가.** `files`가 패키지 디렉터리 밖에 닿을 수 없어 루트와
  `agent-installer/`에 사본을 두고, 두 파일이 갈라지지 않도록 동일성을
  테스트로 묶었다.

## 2차 점검 반영 (2026-07-30)

앞선 점검에서 남았던 항목을 반영. 동작이 바뀐 것은 아래 넷.

- **MCP·플러그인 쓰기 경로의 링크 이탈 검사.** 부트스트랩·design.md·gstack만
  realpath 검사를 하고 있었고, 정작 가장 넓은 쓰기 경로인 10개 CLI의 MCP
  등록·제거와 `.claude/settings.json` 플러그인 기록이 어휘적 검사에 머물러
  있었다. 저장소 안 `.codex`·`.claude`가 홈을 가리키는 Junction이면 항목
  하나를 고르는 것으로 글로벌 설정이 생성·수정됐다.
- **Windows 셸 인용.** 공백이 있을 때만 감싸던 것을 항상 감싸도록 바꿨다.
  `D:\R&D\repo` 아래에서는 gstack clone 명령이 `&`에서 둘로 쪼개졌다.
  POSIX 쪽도 작은따옴표로 바꿔 `$(...)`·백틱까지 막는다.
- **원격 응답 크기 상한(8MiB).** 시간 제한은 "데이터가 계속 오는" 응답을
  막지 못해, 끝나지 않는 본문을 메모리가 다 찰 때까지 읽었다. 번들 재생성
  스크립트도 맨 `fetch`에서 `netFetch`로 옮겨 두 제한을 함께 받는다.
- **상호 배타 플래그 거부.** `--list --set a`는 `--set`을, `design --preview x
  --set y`는 `--set`을 조용히 버렸다. 모르는 인자를 거부하는 것과 같은 이유로
  거부한다.

그 밖에 화면에 나가는 원격 텍스트에서 bidi 오버라이드·폭 없는 유니코드
서식문자를 함께 걷어내고, 미사용 의존성 `@clack/prompts`를 지웠으며(TUI는 Node
표준 라이브러리만 쓴다), 문서에 없던 `.kilocode/mcp.json`과 번들 개수(76)를
바로잡았다.

## 코드·문서 점검 반영 (2026-07-29)

전체 점검에서 나온 항목을 반영. 동작이 바뀐 것은 아래 넷.

- **미리보기 명령 주입 차단.** Windows 오프너가 `cmd /c start`를 써서,
  원격 README에서 온 이름에 `&`가 섞이면 그대로 명령이 실행됐다. webUrl
  인코딩 + 카탈로그 이름 검증 + 셸을 거치지 않는 rundll32로 세 겹을 막고,
  http(s) URL이나 실제로 존재하는 경로만 열도록 제한.
- **`.vscode/settings.json` 부정 항목 추가.** `chat.useAgentsMdFile`이 사는
  파일인데 `.vscode/*`를 무시하는 저장소에서 커밋되지 않아 팀에 전파되지
  않았다.
- **인자 처리.** 루트·design 파서가 모르는 인자를 무시하던 것을 거부로
  바꾸고, 값 플래그가 `--flag=값` 형식도 받도록 통일. 루트에 `--help`를
  붙이고, 버려지던 `--skill-mode`를 대화형 화면까지 전달.
- **설치기 쓰기 경로의 링크 이탈 검사.** design.md 설치·제거, gstack
  clone·삭제, `.gitignore` 쓰기가 어휘적 검사만 하고 있었다.

그 밖에 dry-run이 MCP·design.md 변경을 보고하도록 하고, 네트워크 호출에
20초 제한을 걸었으며, 원격 텍스트의 제어문자를 화면에 내보내지 않도록 했다.
문서는 `--tui` 명칭, Copilot의 stdio MCP 형식 차이, 설치기가 실행하는
제3자 명령을 바로잡거나 새로 적었다.

## GitHub Copilot 지원 (2026-07-29)

- GitHub Copilot CLI와 VS Code Copilot을 지원 도구에 추가. 두 도구 모두
  루트 `AGENTS.md`와 `.agents/skills`를 네이티브로 읽어 import 배선과
  스킬 어댑터가 필요 없음.
- 프로젝트 MCP는 Copilot CLI가 `.github/mcp.json`(`mcpServers`, 로컬 서버는
  `type: "local"`), VS Code가 `.vscode/mcp.json`(`servers`, 로컬 서버는
  `type: "stdio"`). 설치기의 MCP 등록 대상이 8개에서 10개로 늘어남.
- 팀 공유 설정 자리로 `.github/copilot/settings.json`을 만들고, 개인
  오버라이드 `.github/copilot/settings.local.json`은 `.gitignore` 처리.
- VS Code는 `chat.useAgentsMdFile` 설정이 있어야 `AGENTS.md`를 읽으므로
  `.vscode/settings.json`에 키가 없을 때만 추가(기존 값은 보존).
  이를 위해 부트스트랩에 `ensureJsonKeys` 실행기를 추가 — 외부 의존성
  없이 텍스트 삽입으로 처리해 주석·포맷을 보존함.
- `VisualStudio.gitignore`가 `.vscode/*`를 무시하므로 `!.vscode/mcp.json`
  부정 항목을 함께 추가.
- 클라우드 코딩 에이전트는 범위 밖 — 지침은 `AGENTS.md`로 이미 커버되고,
  MCP는 저장소 파일이 아니라 GitHub 웹 설정에서 구성됨.

## Antigravity 지원 (2026-07-18)

- Antigravity(Google 에이전트 IDE/CLI)를 지원 도구에 추가.
  루트 `AGENTS.md`와 `.agents/` 디렉터리를 네이티브로 인식하므로
  기존 공유 `AGENTS.md`·`.agents/skills`를 그대로 사용 —
  import 배선·어댑터·신규 파일이 필요 없음.
- MCP는 홈 글로벌(`~/.gemini/config/mcp_config.json`)에서만 설정되고
  프로젝트 스코프 MCP 파일이 없어 스크립트 관리 범위 밖 →
  agent-installer의 프로젝트 MCP 등록 대상에서도 제외.
- 생성 문서 문구와 완료 요약의 도구 목록에만 반영(구조 변화 없음).
- 프로젝트 루트 `.mcp.json` 적용 요청은 반려 — Google 공식 포럼 확인 결과
  Antigravity는 프로젝트 스코프 MCP를 미지원(기능 요청 상태)이며 루트
  `.mcp.json`을 읽지 않음(해당 주장은 비공식 brain 노트의 오류).

## Matt Pocock skills 플러그인 항목 (2026-07-17)

- agent-installer에 `plugin.mattpocock-skills` 추가 — Claude Code
  마켓플레이스 `mattpocock/skills`에서 `mattpocock-skills@mattpocock`
  플러그인(엔지니어링·생산성 스킬 22종)을 프로젝트 범위로 설치.

## Grok Build 지원 (2026-07-17)

- Grok Build(xAI grok CLI)를 지원 도구에 추가.
  루트 `AGENTS.md`를 네이티브로 읽으므로 import 배선이 필요 없음.
- 프로젝트 설정 `.grok/config.toml` 생성
  (프로젝트 스코프는 mcp_servers·plugins·permission rules만).
- `.grok/skills`를 `.agents/skills`의 Junction/링크/복제본으로 구성하고
  `.gitignore`에 자동 추가.
- agent-installer에 grok MCP 어댑터 추가 — MCP 항목이 8개 CLI
  프로젝트 설정에 동시 등록됨.
- 공식 MiniMax CLI(`mmx`)는 코딩 에이전트가 아니어서(프로젝트 규약
  없음) 지원 대상에서 제외. 스킬 설치 항목도 검토 후 롤백함.

## agent-installer 추가 (2026-07-17)

- 플러그인·MCP·스킬을 체크박스로 골라 설치/제거하는 자기완결 콘솔
  도구 `agent-installer/` 추가. 상태 파일 없이 실제 설정 파일을
  스캔해 판정하며 `--list`, `--dry-run`, `--set` 비대화형 모드 지원.

## Kimi Code 지원

- 루트 `AGENTS.md`와 `.agents/skills`를 네이티브로 사용.
- 프로젝트 MCP 파일 `.kimi-code/mcp.json` 생성.
- 머신별 설정 `.kimi-code/local.toml`을 `.gitignore`에 추가.

## Kilo Code / Kiro 지원

- 프로젝트 로컬 `kilo.jsonc`와 `.kiro/settings/mcp.json` 생성.
- `.kiro/skills`를 `.agents/skills`의 Junction/링크/복제본으로 구성.
- 사용자 홈이나 전역 에이전트 설정은 쓰지 않음.
