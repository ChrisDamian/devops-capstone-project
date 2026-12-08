# Sprint 1 Cheat Sheet

## SPRINT TRANSITION
- **Sprint 0 = PLAN**
- **Sprint 1 = BUILD**

## SPRINT 1 FLOW — `E-S-B-T-C-V-P-B`
- **E**nvironment (`source bin/setup.sh`, `make db`, `make install`)
- **S**tory (Pick Sprint 1 user story from Kanban board)
- **B**ranch (`git checkout -b feature/sprint-1-rest-tdd`)
- **T**est (Write failing test — RED)
- **C**ode (Implement minimum route/model code — GREEN, then REFACTOR)
- **V**erify (`make tests`, `make lint`, live `curl` CRUDL checks)
- **P**ull Request (Open PR, review diff, merge cleanly)
- **B**oard (Move story to **Done** / close as required by rubric)

## TDD — `R-G-R`
- **R**ed — Write a focused test that fails for the right reason
- **G**reen — Write the minimum code to make the test pass
- **R**efactor — Clean up duplication and keep all tests passing

## REST OPERATIONS — `C-R-U-D-L`
- **C**reate: `POST /accounts` → `201 Created`
- **R**ead: `GET /accounts/<id>` → `200 OK` / `404 Not Found`
- **U**pdate: `PUT /accounts/<id>` → `200 OK` / `404 Not Found`
- **D**elete: `DELETE /accounts/<id>` → `204 No Content`
- **L**ist: `GET /accounts` → `200 OK`

## VALIDATION — `T-C-A`
- **T**ests (All unit tests pass)
- **C**overage (`>= 95%` with missing lines reported)
- **A**PI (Live `curl` CRUDL verification)

## EVIDENCE — `D-V-E`
- **D**o (Execute the work)
- **V**erify (Run tests, coverage, and `curl`)
- **E**vidence (Capture screenshots / outputs for learner submission)
