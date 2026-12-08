# Sprint 1 Completion Audit

> **Academic-Integrity Note**: Technical verification gates below reflect automated checks executed in this workspace. Learner-owned GitHub board state and Coursera submission declarations remain for the learner to verify manually.

| # | Gate | Requirement | Technical Evidence | GitHub Evidence | Status | Notes | Blocking Issue |
|---|---|---|---|---|---|---|---|
| 1 | `setup.cfg` configured | Test verbosity, coverage `show_missing = True`, `flake8` and `pylint` rules present | Inspected `setup.cfg` (preserved intact); `coverage report -m` displays missing lines | N/A | Technically verified | `nose==1.3.7` requires Python 3.9 in Cloud IDE (`collections.Callable` removed in 3.11) | None |
| 2 | Development Environment story completed | Environment initialized, dependencies installed, app imports, tests run | `.venv` created; dependencies installed (except `psycopg2-binary` on Windows); `30` tests pass with SQLite | Manual check required: label `technical debt` and move "Setting Up the Development Environment" to **Done** | Technically verified | Local Windows environment lacks Docker/PostgreSQL; used `DATABASE_URI=sqlite:///...` | No local PostgreSQL/Docker on Windows |
| 3 | CREATE tested with `curl` | `POST /accounts` returns `201 Created` with JSON body and persists record | Live `curl.exe` returned `HTTP 201` with `id: 1` | N/A | Technically verified | Tested against `http://127.0.0.1:8080/accounts` | None |
| 4 | LIST tested with `curl` | `GET /accounts` returns `200 OK` with JSON array including created account | Live `curl.exe` returned `HTTP 200` with `[{"id": 1, ...}]` | N/A | Technically verified | Tested against `http://127.0.0.1:8080/accounts` | None |
| 5 | READ tested with `curl` | `GET /accounts/<id>` returns `200 OK` with matching account JSON | Live `curl.exe` returned `HTTP 200` for `/accounts/1` | N/A | Technically verified | Tested against `http://127.0.0.1:8080/accounts/1` | None |
| 6 | UPDATE tested with `curl` | `PUT /accounts/<id>` returns `200 OK` and persists updated fields | Live `curl.exe` returned `HTTP 200` (`"Ada Byron"`); follow-up `GET` confirmed persistence | N/A | Technically verified | Tested against `http://127.0.0.1:8080/accounts/1` | None |
| 7 | DELETE tested with `curl` | `DELETE /accounts/<id>` returns `204 No Content` and follow-up `GET` returns `404 Not Found` | Live `curl.exe` returned `HTTP 204`; follow-up `GET /accounts/1` returned `HTTP 404` | N/A | Technically verified | Tested against `http://127.0.0.1:8080/accounts/1` | None |
