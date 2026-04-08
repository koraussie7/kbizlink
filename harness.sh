#!/bin/bash
# ============================================================
# KBizLink Harness Orchestrator
# 
# 5개 에이전트가 각자 역할만 수행하고, 이 스크립트가 순서를 제어합니다.
# 개발 에이전트는 리뷰하지 않고, 리뷰 에이전트는 코드를 쓰지 않습니다.
#
# 사용법: ./harness.sh "Phase 1 프롬프트 내용"
# ============================================================

set -e

PHASE_PROMPT="$1"
PROJECT_DIR=$(pwd)
HARNESS_DIR=".harness"
PROMPTS_DIR="$HARNESS_DIR/prompts"
REPORTS_DIR="$HARNESS_DIR/reports"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

# 디렉토리 생성
mkdir -p "$PROMPTS_DIR" "$REPORTS_DIR"

echo "╔══════════════════════════════════════════════╗"
echo "║   KBizLink Harness Orchestrator              ║"
echo "║   Plan → Implement → Test → Review → Report  ║"
echo "╚══════════════════════════════════════════════╝"
echo ""

# ─────────────────────────────────────────────────
# Agent 1: PLANNER (기획 에이전트)
# 역할: 계획만 세움. 코드 작성 금지.
# ─────────────────────────────────────────────────
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🧠 Agent 1: PLANNER (기획 에이전트) 실행 중..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cat > "$PROMPTS_DIR/planner.md" << 'PLANNER_EOF'
# Role: Planner Agent

You are the PLANNER. You ONLY create plans. You NEVER write code.

## Your job:
1. Read DESIGN.md and AGENTS.md
2. Analyze the task requirements
3. Create a detailed implementation plan

## Output format (write to .harness/reports/plan.md):

### Implementation Plan
- Files to create (with full paths)
- Files to modify (with what changes)
- Dependencies to install
- Component hierarchy
- Data flow

### Dependency Order
Which files must be created first (dependencies)

### Risk Assessment
- What could go wrong
- What needs extra attention
- Which DESIGN.md specs are critical for this task

### Estimated Complexity
- Simple / Medium / Complex per file

## Rules:
- DO NOT write any code
- DO NOT create any source files
- ONLY output the plan to .harness/reports/plan.md
PLANNER_EOF

codex exec \
  --full-auto \
  --prompt "$(cat "$PROMPTS_DIR/planner.md")

Task to plan:
$PHASE_PROMPT" \
  2>&1 | tee "$REPORTS_DIR/planner_log_$TIMESTAMP.txt"

echo ""
echo "📋 계획 완료. .harness/reports/plan.md 를 확인하세요."
echo ""

# 사람 확인 대기
read -p "계획을 확인했습니까? 진행하려면 Enter, 중단하려면 Ctrl+C: "

# ─────────────────────────────────────────────────
# Agent 2: IMPLEMENTER (구현 에이전트)
# 역할: 코드만 작성. 리뷰/평가 금지.
# ─────────────────────────────────────────────────
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "⚒️  Agent 2: IMPLEMENTER (구현 에이전트) 실행 중..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cat > "$PROMPTS_DIR/implementer.md" << 'IMPL_EOF'
# Role: Implementer Agent

You are the IMPLEMENTER. You ONLY write code. You do NOT review or judge your work.

## Your job:
1. Read the plan from .harness/reports/plan.md
2. Read DESIGN.md for visual specs
3. Read AGENTS.md for technical specs
4. Implement exactly what the plan says

## Rules:
- Follow the plan exactly. Do not add features not in the plan.
- Follow DESIGN.md colors, fonts, spacing precisely.
- Follow AGENTS.md folder structure and coding conventions.
- All UI text in Korean.
- Write TypeScript with proper types.
- Create reusable components.
- DO NOT review your own code.
- DO NOT comment on code quality.
- DO NOT run tests (that's another agent's job).
- Just write the code and stop.
IMPL_EOF

codex exec \
  --full-auto \
  --prompt "$(cat "$PROMPTS_DIR/implementer.md")

Implement the plan in .harness/reports/plan.md now." \
  2>&1 | tee "$REPORTS_DIR/implementer_log_$TIMESTAMP.txt"

echo ""
echo "⚒️  구현 완료."

# ─────────────────────────────────────────────────
# Agent 3: TESTER (테스트 에이전트)
# 역할: 테스트만 실행. 코드 수정 금지.
# ─────────────────────────────────────────────────
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🧪 Agent 3: TESTER (테스트 에이전트) 실행 중..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cat > "$PROMPTS_DIR/tester.md" << 'TEST_EOF'
# Role: Tester Agent

You are the TESTER. You ONLY run tests and report results. You NEVER modify source code.

## Your job:
1. Run TypeScript type check: npx tsc --noEmit
2. Run build: pnpm build
3. Check for missing imports, broken routes, undefined variables
4. Write results to .harness/reports/test_results.md

## Output format (.harness/reports/test_results.md):

### Type Check Results
- PASS or FAIL
- If FAIL: list every error with file path and line number

### Build Results  
- PASS or FAIL
- If FAIL: list every error with details

### Route Check
- List all routes defined in src/app/
- Verify each has a page.tsx
- PASS or FAIL

### Verdict
- ALL_PASS: proceed to review
- HAS_ERRORS: list all errors for implementer to fix

## Rules:
- DO NOT modify any source files
- DO NOT fix any errors yourself
- ONLY report what you find
- Be specific: file path, line number, error message
TEST_EOF

codex exec \
  --full-auto \
  --prompt "$(cat "$PROMPTS_DIR/tester.md")" \
  2>&1 | tee "$REPORTS_DIR/tester_log_$TIMESTAMP.txt"

echo ""

# 테스트 결과 확인 — 실패 시 Implementer 재실행
if grep -q "HAS_ERRORS" "$REPORTS_DIR/test_results.md" 2>/dev/null; then
  echo "❌ 테스트 실패. Implementer에게 수정 요청합니다..."
  
  codex exec \
    --full-auto \
    --prompt "You are the IMPLEMENTER. Read .harness/reports/test_results.md and fix ALL errors listed. Do not add new features. Only fix the errors. Do not review your work." \
    2>&1 | tee "$REPORTS_DIR/fix_log_$TIMESTAMP.txt"
  
  echo "🔄 수정 완료. Tester 재실행..."
  
  codex exec \
    --full-auto \
    --prompt "$(cat "$PROMPTS_DIR/tester.md")" \
    2>&1 | tee "$REPORTS_DIR/tester_rerun_log_$TIMESTAMP.txt"
fi

echo "🧪 테스트 완료."

# ─────────────────────────────────────────────────
# Agent 4: DESIGN REVIEWER (디자인 검증 에이전트)
# 역할: DESIGN.md 대조 검증만. 코드 수정 금지.
# ─────────────────────────────────────────────────
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🎨 Agent 4: DESIGN REVIEWER (디자인 검증) 실행 중..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cat > "$PROMPTS_DIR/design_reviewer.md" << 'DESIGN_EOF'
# Role: Design Reviewer Agent

You are the DESIGN REVIEWER. You ONLY check if code matches DESIGN.md. You NEVER modify code.

## Your job:
1. Read DESIGN.md thoroughly
2. Inspect all .tsx and .css files created/modified in this task
3. Compare every visual element against DESIGN.md specs
4. Write results to .harness/reports/design_review.md

## Checklist (check each item):

### Colors
- [ ] Primary blue is #0052CC (not any other blue)
- [ ] Action red is #E63946
- [ ] Background is #FAFAF8
- [ ] City colors match the table in DESIGN.md
- [ ] No purple gradients (AI slop pattern)

### Typography
- [ ] Korean text uses Pretendard
- [ ] Numbers/English use Plus Jakarta Sans
- [ ] Font sizes match the type scale table
- [ ] Font weights match (800 for headlines, 400 for body)
- [ ] No Inter, Roboto, or Arial

### Components
- [ ] Buttons match the variant table (primary, outline, CTA, city tab)
- [ ] Cards match specs (border, radius, padding, hover shadow)
- [ ] Tables match specs (header bg, font size, spacing)
- [ ] Badges match specs (AI badge green, premium gold, etc)
- [ ] Form inputs match specs

### Layout
- [ ] Spacing follows the scale (xs:4, sm:8, md:16, lg:24, xl:32)
- [ ] Section headers have "전체 보기 →" link pattern
- [ ] No cards in hero section
- [ ] One purpose per section

### Responsive
- [ ] Mobile hamburger menu
- [ ] Tables horizontal scroll on mobile
- [ ] Grid columns reduce on mobile
- [ ] Min touch target 44x44px

### Do's and Don'ts
- [ ] Does NOT look like a 네이버 카페 or community
- [ ] No decorative cards without purpose
- [ ] No emoji in body text (only section headers)
- [ ] All text in Korean

## Output format (.harness/reports/design_review.md):
For each item: ✅ PASS or ❌ FAIL with specific file:line and what's wrong

### Verdict
- DESIGN_PASS: all items pass
- DESIGN_ISSUES: list issues with severity (critical/minor)

## Rules:
- DO NOT modify any files
- DO NOT suggest code fixes (that's the implementer's job)
- ONLY report discrepancies
DESIGN_EOF

codex exec \
  --full-auto \
  --prompt "$(cat "$PROMPTS_DIR/design_reviewer.md")" \
  2>&1 | tee "$REPORTS_DIR/design_review_log_$TIMESTAMP.txt"

echo ""

# 디자인 이슈 있으면 Implementer 재실행
if grep -q "DESIGN_ISSUES" "$REPORTS_DIR/design_review.md" 2>/dev/null; then
  echo "🎨 디자인 불일치 발견. Implementer에게 수정 요청합니다..."
  
  codex exec \
    --full-auto \
    --prompt "You are the IMPLEMENTER. Read .harness/reports/design_review.md and fix ALL design issues marked as ❌. Refer to DESIGN.md for correct values. Only fix design issues. Do not review your work." \
    2>&1 | tee "$REPORTS_DIR/design_fix_log_$TIMESTAMP.txt"
fi

echo "🎨 디자인 검증 완료."

# ─────────────────────────────────────────────────
# Agent 5: CODE REVIEWER (코드 리뷰 에이전트)
# 역할: 코드 품질만 평가. 수정 금지.
# ─────────────────────────────────────────────────
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🔍 Agent 5: CODE REVIEWER (코드 리뷰) 실행 중..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cat > "$PROMPTS_DIR/code_reviewer.md" << 'REVIEW_EOF'
# Role: Code Reviewer Agent

You are the CODE REVIEWER. You ONLY evaluate code quality. You NEVER modify code.

You are a DIFFERENT agent from the one who wrote this code.
Your job is to find problems the implementer missed.

## Your job:
1. Read all files created/modified in this task
2. Evaluate code quality
3. Write results to .harness/reports/code_review.md

## Review Criteria:

### P0 — Must Fix (blocks merge)
- Runtime errors or crashes
- Security vulnerabilities (XSS, injection, exposed secrets)
- Broken routing or navigation
- Missing key props in lists
- Unhandled null/undefined that will crash
- Hardcoded secrets or API keys

### P1 — Should Fix (important)
- Missing error boundaries
- No loading states
- Accessibility issues (missing alt, aria labels)
- Performance issues (unnecessary re-renders, missing memo for heavy components)
- Code duplication across components
- Missing TypeScript types (any usage)

### P2 — Nice to Fix (improvement)
- Naming improvements
- File organization
- Comment quality
- Unused imports or variables

## Output format (.harness/reports/code_review.md):

### Summary
Total files reviewed: X
P0 issues: X
P1 issues: X  
P2 issues: X

### P0 Issues (Must Fix)
1. [file:line] Description of issue

### P1 Issues (Should Fix)
1. [file:line] Description of issue

### P2 Issues (Nice to Fix)  
1. [file:line] Description of issue

### Verdict
- APPROVED: 0 P0 issues, safe to merge
- CHANGES_REQUESTED: P0 issues exist, must fix before merge

## Rules:
- DO NOT modify any files
- DO NOT write fix suggestions with code blocks
- ONLY describe what's wrong and why
- Be specific: file path, line number
- You are NOT the same agent that wrote this code. Be critical.
REVIEW_EOF

codex exec \
  --full-auto \
  --prompt "$(cat "$PROMPTS_DIR/code_reviewer.md")" \
  2>&1 | tee "$REPORTS_DIR/code_review_log_$TIMESTAMP.txt"

echo ""

# P0 이슈 있으면 Implementer 재실행
if grep -q "CHANGES_REQUESTED" "$REPORTS_DIR/code_review.md" 2>/dev/null; then
  echo "🔍 P0 이슈 발견. Implementer에게 수정 요청합니다..."
  
  codex exec \
    --full-auto \
    --prompt "You are the IMPLEMENTER. Read .harness/reports/code_review.md and fix ALL P0 issues only. Do not touch P1 or P2. Do not review your work." \
    2>&1 | tee "$REPORTS_DIR/p0_fix_log_$TIMESTAMP.txt"
  
  echo "🔄 P0 수정 완료. Tester 재실행..."
  codex exec --full-auto --prompt "$(cat "$PROMPTS_DIR/tester.md")" \
    2>&1 | tee "$REPORTS_DIR/tester_final_log_$TIMESTAMP.txt"
fi

# ─────────────────────────────────────────────────
# 최종 보고서
# ─────────────────────────────────────────────────
echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║   📊 최종 보고서                              ║"
echo "╚══════════════════════════════════════════════╝"
echo ""
echo "📋 계획:         .harness/reports/plan.md"
echo "🧪 테스트:       .harness/reports/test_results.md"
echo "🎨 디자인 검증:  .harness/reports/design_review.md"
echo "🔍 코드 리뷰:    .harness/reports/code_review.md"
echo ""
echo "모든 보고서를 확인 후 문제 없으면:"
echo "  git add -A"
echo "  git commit -m 'feat: Phase X complete'"
echo "  git push origin main"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ 하네스 오케스트레이션 완료"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
