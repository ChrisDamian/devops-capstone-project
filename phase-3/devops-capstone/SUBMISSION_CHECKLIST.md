# DevOps Capstone — 33-Task Submission Checklist

> **Integrity Rule**: Only artifacts physically inspected in the repository are marked `VERIFIED — READY TO SUBMIT`. Unimported lab screenshots, logs, and outputs are marked `COMPLETED — EVIDENCE PENDING` or `MISSING — DO NOT SUBMIT YET`.

| Task # | Submission Type | Expected Filename / Path | Status | Action Required |
|---|---|---|---|---|
| 1 | Public GitHub URL (`README.md`) | `README.md` | **READY TO PUSH** | `ci-build.yaml` badge added for `ChrisDamian/devops-capstone-project`; push/merge to `main` so GitHub Actions runs and badge goes live |
| 2 | Public GitHub URL (`user-story.md`) | `.github/ISSUE_TEMPLATE/user-story.md` | **VERIFIED — READY TO SUBMIT** | Confirm repo is Public on GitHub |
| 3 | Screenshot (New Issues) | `planning-userstories-done.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 4 | Screenshot (Ice Box) | `planning-productbacklog-done.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 5 | Screenshot (Labels) | `planning-labels-done.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 6 | Screenshot (Sprint 1 Backlog) | `planning-kanban-done.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 7 | Public GitHub URL (`setup.cfg`) | `setup.cfg` | **VERIFIED — READY TO SUBMIT** | Confirm repo is Public on GitHub |
| 8 | Screenshot (Dev Env Done) | `rest-techdebt-done.png` / `.jpeg` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 9 | Screenshot (Read Done) | `read-accounts.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 10 | Screenshot (List Done) | `list-accounts.png` / `.jpeg` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 11 | Screenshot (Update Done) | `update-accounts.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 12 | Screenshot (Delete Done) | `delete-accounts.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 13 | Text output (CREATE cURL) | `rest-create-done` | **COMPLETED — EVIDENCE PENDING** | Import saved `rest-create-done` file to `phase-3/devops-capstone/02-rest-api/` |
| 14 | Text output (LIST cURL) | `rest-list-done` | **COMPLETED — EVIDENCE PENDING** | Import saved `rest-list-done` file to `phase-3/devops-capstone/02-rest-api/` |
| 15 | Text output (READ cURL) | `rest-read-done` | **COMPLETED — EVIDENCE PENDING** | Import saved `rest-read-done` file to `phase-3/devops-capstone/02-rest-api/` |
| 16 | Text output (UPDATE cURL) | `rest-update-done` | **COMPLETED — EVIDENCE PENDING** | Import saved `rest-update-done` file to `phase-3/devops-capstone/02-rest-api/` |
| 17 | Text output (DELETE cURL) | `rest-delete-done` | **COMPLETED — EVIDENCE PENDING** | Import saved `rest-delete-done` file to `phase-3/devops-capstone/02-rest-api/` |
| 18 | Screenshot (Sprint 2 Plan) | `sprint2-plan.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 19 | Text/Screenshot (CI Output) | `ci-workflow-done` | **COMPLETED — EVIDENCE PENDING** | Import `ci-workflow-done` to `phase-3/devops-capstone/04-ci/` |
| 20 | Screenshot (CI Kanban Done) | `ci-kanban-done.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 21 | Public GitHub URL (`ci-build.yaml`) | `.github/workflows/ci-build.yaml` | **READY TO PUSH** | Created `.github/workflows/ci-build.yaml` (checkout → flake8 → nosetests); push/merge to `main` to verify live run |
| 22 | Public GitHub URL (`__init__.py` w/ Talisman) | `service/__init__.py` | **READY TO PUSH** | Added `Talisman(app)` and `CORS(app)` + unit tests (32/32 passing); push/merge to `main` |
| 23 | Text output (Security Tests) | `security-headers-done` | **COMPLETED — EVIDENCE PENDING** | Import `security-headers-done` to `phase-3/devops-capstone/05-security/` |
| 24 | Screenshot (Security Kanban Done) | `security-kanban-done.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 25 | Screenshot (Sprint 3 Plan) | `sprint3-plan.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 26 | Text output (K8s App JSON) | `kube-app-output` | **COMPLETED — EVIDENCE PENDING** | Import `kube-app-output` to `phase-3/devops-capstone/06-docker/` |
| 27 | Screenshot (Docker Done) | `kube-docker-done.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 28 | Screenshot (K8s Done) | `kube-kubernetes-done.jpg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
| 29 | Public GitHub URL (`Dockerfile`) | `Dockerfile` | **READY TO PUSH** | Created root `Dockerfile` (`python:3.9-slim`, `EXPOSE 8080`, `gunicorn`); push/merge to `main` |
| 30 | Text output (Docker Images) | `kube-images` | **COMPLETED — EVIDENCE PENDING** | Import `kube-images` to `phase-3/devops-capstone/06-docker/` |
| 31 | Text output (K8s Deployment) | `kube-deploy-accounts` | **COMPLETED — EVIDENCE PENDING** | Import `kube-deploy-accounts` to `phase-3/devops-capstone/07-kubernetes/` |
| 32 | Text output (`pipelinerun.txt`) | `pipelinerun.txt` | **COMPLETED — EVIDENCE PENDING** | Import `pipelinerun.txt` to `phase-3/devops-capstone/08-tekton-cd/` |
| 33 | Screenshot (CD Pipeline Done) | `cd-pipeline-done.jpeg` / `.png` | **COMPLETED — EVIDENCE PENDING** | Import screenshot to `phase-3/devops-capstone/screenshots/` |
