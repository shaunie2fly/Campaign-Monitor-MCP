#!/bin/bash

# create-new-feature.sh - Creates a new feature branch and spec file
# Usage: create-new-feature.sh --json "feature description"

set -e

# Parse arguments
JSON_MODE=false
FEATURE_DESC=""

while [[ $# -gt 0 ]]; do
    case $1 in
        --json)
            JSON_MODE=true
            shift
            FEATURE_DESC="$1"
            shift
            ;;
        *)
            echo "Usage: $0 --json \"feature description\""
            exit 1
            ;;
    esac
done

if [ "$JSON_MODE" = false ] || [ -z "$FEATURE_DESC" ]; then
    echo '{"error": "Missing feature description. Usage: --json \"feature description\""}'
    exit 1
fi

# Get repo root
REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
if [ -z "$REPO_ROOT" ]; then
    echo '{"error": "Not in a git repository and could not determine repo root"}'
    exit 1
fi

cd "$REPO_ROOT"

# Generate branch name from feature description
# Convert to lowercase, replace spaces with hyphens, remove special chars
BRANCH_NAME=$(echo "$FEATURE_DESC" | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9 ]//g' | sed 's/ \+/ /g' | sed 's/ /-/g' | sed 's/^-*//' | sed 's/-*$//' | head -c 50)

# Add timestamp to avoid conflicts
TIMESTAMP=$(date +%Y%m%d-%H%M%S)
BRANCH_NAME="feature/${BRANCH_NAME}-${TIMESTAMP}"

# Create branch
if ! git checkout -b "$BRANCH_NAME" 2>/dev/null; then
    echo "{\"error\": \"Failed to create branch: $BRANCH_NAME\"}"
    exit 1
fi

# Generate spec filename
SPEC_NAME=$(echo "$FEATURE_DESC" | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9 ]//g' | sed 's/ \+/ /g' | sed 's/ /_/g' | sed 's/^_*//' | sed 's/_*$//' | head -c 30)
SPEC_FILE="${REPO_ROOT}/documentation/${SPEC_NAME}_spec.md"

# Create spec file directory if it doesn't exist
mkdir -p "$(dirname "$SPEC_FILE")"

# Initialize spec file with header
cat > "$SPEC_FILE" << 'EOF'
# Feature Specification: [FEATURE_NAME]

**Constitution Compliance:**
- ✅ Security-First Design: Authentication and PII protection requirements specified
- ✅ Robust Error Handling: Error scenarios and recovery mechanisms defined
- ✅ Observable Operations: Logging and monitoring requirements included
- ✅ Idempotency & Safety: Safety considerations for destructive operations outlined
- ✅ Pagination & Performance: Performance and scalability requirements addressed
- ✅ Extensible Architecture: Design follows established domain patterns

## Overview
[Clear, concise description of the feature and its business value]

## Problem Statement
[What problem does this feature solve? What pain points does it address?]

## Success Criteria
[How do we know this feature is successful? What measurable outcomes indicate success?]
EOF

# Output JSON result
cat << EOF
{
    "BRANCH_NAME": "$BRANCH_NAME",
    "SPEC_FILE": "$SPEC_FILE"
}
EOF