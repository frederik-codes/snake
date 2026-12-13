#!/usr/bin/env bash
# Hilfsskript für das GitHub-Projekt-Board der Software Factory.
#
#   project.sh ready                 -> Issue-Nummern in "Ready" mit Label "claude" (eine pro Zeile)
#   project.sh status <issue>        -> aktueller Status des Issues auf dem Board
#   project.sh set <issue> <Status>  -> Status setzen (z. B. "In progress")
#
# Benötigt: GH_TOKEN (PAT mit Scope "project"), PROJECT_OWNER, PROJECT_NUMBER, GITHUB_REPOSITORY
set -euo pipefail

: "${PROJECT_OWNER:?}" "${PROJECT_NUMBER:?}" "${GITHUB_REPOSITORY:?}"
REPO_OWNER="${GITHUB_REPOSITORY%/*}"
REPO_NAME="${GITHUB_REPOSITORY#*/}"
LABEL="${FACTORY_LABEL:-claude}"

project_meta() {
  gh api graphql -f owner="$PROJECT_OWNER" -F number="$PROJECT_NUMBER" -f query='
    query($owner: String!, $number: Int!) {
      user(login: $owner) {
        projectV2(number: $number) {
          id
          field(name: "Status") {
            ... on ProjectV2SingleSelectField { id options { id name } }
          }
        }
      }
    }'
}

# Liefert die Item-ID des Issues auf dem Board (legt das Item an, falls es fehlt).
item_id() {
  local issue="$1" project_id="$2"
  local data id
  data=$(gh api graphql -f owner="$REPO_OWNER" -f repo="$REPO_NAME" -F number="$issue" -f query='
    query($owner: String!, $repo: String!, $number: Int!) {
      repository(owner: $owner, name: $repo) {
        issue(number: $number) {
          id
          projectItems(first: 20) { nodes { id project { id } } }
        }
      }
    }')
  id=$(jq -r --arg p "$project_id" '.data.repository.issue.projectItems.nodes[] | select(.project.id == $p) | .id' <<<"$data" | head -n1)
  if [[ -z "$id" ]]; then
    local content_id
    content_id=$(jq -r '.data.repository.issue.id' <<<"$data")
    id=$(gh api graphql -f project="$project_id" -f content="$content_id" -f query='
      mutation($project: ID!, $content: ID!) {
        addProjectV2ItemById(input: {projectId: $project, contentId: $content}) { item { id } }
      }' --jq '.data.addProjectV2ItemById.item.id')
  fi
  echo "$id"
}

cmd="${1:-}"
case "$cmd" in
  ready)
    gh api graphql --paginate -f owner="$PROJECT_OWNER" -F number="$PROJECT_NUMBER" -f query='
      query($owner: String!, $number: Int!, $endCursor: String) {
        user(login: $owner) {
          projectV2(number: $number) {
            items(first: 100, after: $endCursor) {
              pageInfo { hasNextPage endCursor }
              nodes {
                status: fieldValueByName(name: "Status") {
                  ... on ProjectV2ItemFieldSingleSelectValue { name }
                }
                content {
                  ... on Issue {
                    number state
                    repository { nameWithOwner }
                    labels(first: 50) { nodes { name } }
                  }
                }
              }
            }
          }
        }
      }' \
    | jq -r --arg repo "$GITHUB_REPOSITORY" --arg label "$LABEL" '
        .data.user.projectV2.items.nodes[]
        | select(.status.name == "Ready")
        | select(.content.repository.nameWithOwner == $repo and .content.state == "OPEN")
        | select([.content.labels.nodes[].name] | index($label))
        | .content.number'
    ;;
  status)
    issue="${2:?Issue-Nummer fehlt}"
    gh api graphql -f owner="$REPO_OWNER" -f repo="$REPO_NAME" -F number="$issue" -f query='
      query($owner: String!, $repo: String!, $number: Int!) {
        repository(owner: $owner, name: $repo) {
          issue(number: $number) {
            projectItems(first: 20) {
              nodes {
                project { number }
                status: fieldValueByName(name: "Status") {
                  ... on ProjectV2ItemFieldSingleSelectValue { name }
                }
              }
            }
          }
        }
      }' \
    | jq -r --argjson p "$PROJECT_NUMBER" '.data.repository.issue.projectItems.nodes[] | select(.project.number == $p) | .status.name // ""'
    ;;
  set)
    issue="${2:?Issue-Nummer fehlt}"
    status="${3:?Status fehlt}"
    meta=$(project_meta)
    project_id=$(jq -r '.data.user.projectV2.id' <<<"$meta")
    field_id=$(jq -r '.data.user.projectV2.field.id' <<<"$meta")
    option_id=$(jq -r --arg s "$status" '.data.user.projectV2.field.options[] | select(.name == $s) | .id' <<<"$meta")
    if [[ -z "$option_id" ]]; then
      echo "Status \"$status\" gibt es auf dem Board nicht." >&2
      exit 1
    fi
    item=$(item_id "$issue" "$project_id")
    gh api graphql -f project="$project_id" -f item="$item" -f field="$field_id" -f option="$option_id" -f query='
      mutation($project: ID!, $item: ID!, $field: ID!, $option: String!) {
        updateProjectV2ItemFieldValue(input: {
          projectId: $project, itemId: $item, fieldId: $field,
          value: { singleSelectOptionId: $option }
        }) { projectV2Item { id } }
      }' >/dev/null
    echo "Issue #$issue -> $status"
    ;;
  *)
    echo "Aufruf: $0 ready | status <issue> | set <issue> <Status>" >&2
    exit 2
    ;;
esac
