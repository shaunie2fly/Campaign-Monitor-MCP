#!/bin/bash

# check-prerequisites.sh - Analyzes available design documents for implementation
# Usage: check-prerequisites.sh --json [--require-tasks] [--include-tasks]

set -e

# Parse arguments
JSON_MODE=false
REQUIRE_TASKS=false
INCLUDE_TASKS=false

while [[ $# -gt 0 ]]; do
    case $1 in
        --json)
            JSON_MODE=true
            shift
            ;;
        --require-tasks)
            REQUIRE_TASKS=true
            shift
            ;;
        --include-tasks)
            INCLUDE_TASKS=true
            shift
            ;;
        *)
            echo "Usage: $0 --json [--require-tasks] [--include-tasks]"
            exit 1
            ;;
    esac
done

if [ "$JSON_MODE" = false ]; then
    echo '{"error": "Missing --json flag"}'
    exit 1
fi

# Get repo root
REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
cd "$REPO_ROOT"

# Determine feature directory
FEATURE_DIR="${REPO_ROOT}/documentation"

# Check available design documents
AVAILABLE_DOCS=()

if [ -f "${REPO_ROOT}/documentation/plan.md" ]; then
    AVAILABLE_DOCS+=("plan.md")
fi

if [ -f "${REPO_ROOT}/documentation/data-model.md" ]; then
    AVAILABLE_DOCS+=("data-model.md")
fi

if [ -d "${REPO_ROOT}/documentation/contracts" ]; then
    AVAILABLE_DOCS+=("contracts/")
fi

if [ -f "${REPO_ROOT}/documentation/research.md" ]; then
    AVAILABLE_DOCS+=("research.md")
fi

if [ -f "${REPO_ROOT}/documentation/quickstart.md" ]; then
    AVAILABLE_DOCS+=("quickstart.md")
fi

# Check for the specification we just created
if [ -f "${REPO_ROOT}/documentation/campaign_monitor_mvp_spec.md" ]; then
    AVAILABLE_DOCS+=("campaign_monitor_mvp_spec.md")
fi

# Check for tasks.md if required
if [ "$REQUIRE_TASKS" = true ] && [ ! -f "${REPO_ROOT}/documentation/tasks.md" ]; then
    echo '{"error": "tasks.md not found. Run /tasks command first."}'
    exit 1
fi

# Include tasks.md in available docs if requested
if [ "$INCLUDE_TASKS" = true ] && [ -f "${REPO_ROOT}/documentation/tasks.md" ]; then
    AVAILABLE_DOCS+=("tasks.md")
fi

# Output JSON result
cat << EOF
{
    "FEATURE_DIR": "$FEATURE_DIR",
    "AVAILABLE_DOCS": [$(printf '"%s",' "${AVAILABLE_DOCS[@]}" | sed 's/,$//')]
}
EOF