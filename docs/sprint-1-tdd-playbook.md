# Sprint 1 TDD Playbook — Customer Accounts Microservice

## 1. Sprint 1 Overview
Sprint 1 focuses on building the RESTful Customer Accounts microservice (`service/`) using **Test-Driven Development (TDD)** while maintaining at least **95% test coverage** across the `service` package.

## 2. Environment Procedure
- **IBM Cloud IDE / Linux**:
  ```bash
  source bin/setup.sh
  make install
  make db
  ```
- **Local Windows Development (SQLite fallback when Docker/PostgreSQL is unavailable)**:
  ```powershell
  python -m venv .venv
  .\.venv\Scripts\pip.exe install -r requirements.txt
  ```
  Set `DATABASE_URI="sqlite:///:memory:"` for tests or `DATABASE_URI="sqlite:///local_verify.db"` for local `flask run`.

## 3. Existing Architecture
- `service/__init__.py`: Initializes Flask `app`, loads `service.config`, registers routes, models, error handlers, CLI commands, and initializes the database.
- `service/models.py`: Defines `PersistentBase` (`create`, `update`, `delete`, `init_db`, `all`, `find`) and `Account` (`id`, `name`, `email`, `address`, `phone_number`, `date_joined`).
- `service/routes.py`: Implements `/health`, `/`, and `/accounts` REST endpoints.
- `service/common/error_handlers.py`: JSON error responses for `DataValidationError` (400), 400, 404, 405, 415, and 500.
- `tests/`: `factories.py`, `test_models.py`, `test_routes.py`, `test_cli_commands.py`.

## 4. TDD Explanation & 5. RED-GREEN-REFACTOR Cycle
1. **RED**: Write a focused test in `tests/test_routes.py` for the missing endpoint and run it to verify it fails for the expected reason (e.g., `405` or `404`).
2. **GREEN**: Implement the minimum correct route logic in `service/routes.py` to make the test pass.
3. **REFACTOR**: Clean up code, verify `Location` headers (e.g., `url_for("get_accounts", ...)`), and re-run the full suite.

## 6. REST Route Contracts
| Operation | Method | Route | Request Body | Success Status & Body | Error Cases | Persistence |
|---|---|---|---|---|---|---|
| CREATE | `POST` | `/accounts` | JSON Account | `201 Created`, Account JSON + `Location` | `400`, `415` | Inserts row |
| LIST | `GET` | `/accounts` | None | `200 OK`, JSON array (`[]` if empty) | — | Read-only |
| READ | `GET` | `/accounts/<int:account_id>` | None | `200 OK`, Account JSON | `404` | Read-only |
| UPDATE | `PUT` | `/accounts/<int:account_id>` | JSON Account | `200 OK`, updated Account JSON | `400`, `404`, `415` | Updates row |
| DELETE | `DELETE` | `/accounts/<int:account_id>` | None | `204 No Content`, `""` | Idempotent `204` | Deletes row if found |

## 7. Tests Added
- `tests/test_routes.py`: `test_get_account_list`, `test_get_account_list_empty`, `test_get_account`, `test_get_account_not_found`, `test_update_account`, `test_update_account_not_found`, `test_update_account_bad_request`, `test_update_account_unsupported_media_type`, `test_delete_account`, `test_delete_account_not_found`, `test_method_not_allowed`.
- `tests/test_models.py`: `test_repr_account`, `test_deserialize_without_date_joined`.

## 8. Implementation Summary
Implemented `list_accounts`, `get_accounts`, `update_accounts`, and `delete_accounts` in `service/routes.py`, and updated `create_accounts` to set the `Location` header using `url_for("get_accounts", account_id=account.id, _external=True)`.

## 9. Coverage Procedure
- Cloud IDE: `make tests` (runs `nosetests -vv --with-spec --spec-color --with-coverage --cover-package=service`)
- Python 3.11+ / Windows:
  ```powershell
  $env:DATABASE_URI="sqlite:///:memory:"
  .\.venv\Scripts\coverage.exe run --source=service -m unittest discover -s tests -v
  .\.venv\Scripts\coverage.exe report -m
  ```
  Threshold: **>= 95%** (verified at **95%** across 30 tests).

## 10. Curl Verification Procedure
Start the service locally (`flask run --host=127.0.0.1 --port=8080`) and run the individual `curl` commands for `POST`, `GET` (list), `GET` (by ID), `PUT`, and `DELETE`, or run `scripts/verify_api.sh` in bash.

## 11. Common Errors and Fixes
- `psycopg2-binary==2.9.3` fails to build on Windows without `pg_config`: use SQLite via `DATABASE_URI` locally, or run inside the Linux/Cloud IDE container with PostgreSQL.
- `nose==1.3.7` raises `AttributeError: module 'collections' has no attribute 'Callable'` on Python 3.10+: use `coverage run -m unittest discover -s tests -v` on Python 3.11+.
- PowerShell `curl.exe -d '{"name":...}'` strips inner quotes: pipe JSON via `--data-binary "@-"` or use `Invoke-RestMethod`.

## 12. Completion Checklist
- [x] `LIST`, `READ`, `UPDATE`, `DELETE` implemented and unit-tested
- [x] 30/30 tests passing, 95% coverage, 0 flake8 errors
- [x] Live `curl` CRUDL cycle verified against local Flask service
- [ ] Learner review, GitHub Kanban board update, and Coursera submission

## 13. Learner Reflection Prompts
1. Why do we write a failing test (RED) before implementing the route handler?
2. Why does `DELETE /accounts/<id>` return `204 No Content` even if the account does not exist?
3. What is the difference between unit tests using `app.test_client()` and manual `curl` verification against a running server?
