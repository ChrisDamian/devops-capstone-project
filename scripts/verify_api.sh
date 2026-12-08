#!/usr/bin/env bash
# Local development verification script for the Customer Accounts microservice.
# For local development verification only — do not run against remote/production systems.

set -euo pipefail

BASE_URL="${BASE_URL:-http://127.0.0.1:8080}"

echo "=== 0. HEALTH CHECK (GET /health) ==="
curl -sf "${BASE_URL}/health"
echo ""

echo "=== 1. CREATE (POST /accounts) ==="
CREATE_RESP=$(curl -sS -w "\n%{http_code}" -X POST "${BASE_URL}/accounts" \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ada@example.test","address":"10 Analytical Way","phone_number":"555-0101"}')
CREATE_CODE=$(echo "${CREATE_RESP}" | tail -n1)
CREATE_BODY=$(echo "${CREATE_RESP}" | sed '$d')
echo "Status: ${CREATE_CODE}"
echo "Body: ${CREATE_BODY}"
if [ "${CREATE_CODE}" != "201" ]; then
  echo "Expected 201 Created" >&2
  exit 1
fi

ACCOUNT_ID=$(python3 -c 'import json, sys; print(json.loads(sys.stdin.read())["id"])' <<< "${CREATE_BODY}")
echo "Captured ACCOUNT_ID=${ACCOUNT_ID}"

echo "=== 2. LIST (GET /accounts) ==="
curl -sf "${BASE_URL}/accounts"
echo ""

echo "=== 3. READ (GET /accounts/${ACCOUNT_ID}) ==="
curl -sf "${BASE_URL}/accounts/${ACCOUNT_ID}"
echo ""

echo "=== 4. UPDATE (PUT /accounts/${ACCOUNT_ID}) ==="
UPDATE_CODE=$(curl -sS -o /dev/null -w "%{http_code}" -X PUT "${BASE_URL}/accounts/${ACCOUNT_ID}" \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Byron","email":"ada@example.test","address":"42 Engine Ln","phone_number":"555-0199"}')
echo "Status: ${UPDATE_CODE}"
if [ "${UPDATE_CODE}" != "200" ]; then
  echo "Expected 200 OK" >&2
  exit 1
fi

echo "=== 5. READ AFTER UPDATE (GET /accounts/${ACCOUNT_ID}) ==="
curl -sf "${BASE_URL}/accounts/${ACCOUNT_ID}"
echo ""

echo "=== 6. DELETE (DELETE /accounts/${ACCOUNT_ID}) ==="
DELETE_CODE=$(curl -sS -o /dev/null -w "%{http_code}" -X DELETE "${BASE_URL}/accounts/${ACCOUNT_ID}")
echo "Status: ${DELETE_CODE}"
if [ "${DELETE_CODE}" != "204" ]; then
  echo "Expected 204 No Content" >&2
  exit 1
fi

echo "=== 7. READ AFTER DELETE (GET /accounts/${ACCOUNT_ID}) ==="
AFTER_DELETE_CODE=$(curl -sS -o /dev/null -w "%{http_code}" "${BASE_URL}/accounts/${ACCOUNT_ID}")
echo "Status: ${AFTER_DELETE_CODE}"
if [ "${AFTER_DELETE_CODE}" != "404" ]; then
  echo "Expected 404 Not Found" >&2
  exit 1
fi

echo "Local CRUDL verification completed successfully."
