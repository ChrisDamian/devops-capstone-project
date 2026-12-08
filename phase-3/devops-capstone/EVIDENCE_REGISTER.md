# DevOps Capstone Evidence Register

| Artifact | Status | Repository Path | Notes |
|---|---|---|---|
| `README.md` | **READY TO PUSH** | `README.md` | Contains `# DevOps Capstone Template` and `ci-build.yaml` badge; push/merge to `main` |
| `user-story.md` | **VERIFIED — READY TO SUBMIT** | `.github/ISSUE_TEMPLATE/user-story.md` | Present on `origin/main` |
| `setup.cfg` | **VERIFIED — READY TO SUBMIT** | `setup.cfg` | Present on `origin/main`; configures `nosetests`, `coverage`, `flake8`, `pylint` |
| `service/__init__.py` | **READY TO PUSH** | `service/__init__.py` | Contains `Talisman(app)` and `CORS(app)` (32/32 tests passing); push/merge to `main` |
| `tekton/pvc.yaml`, `tekton/pipeline.yaml`, `tekton/tasks.yaml` | **VERIFIED** (in repo) | `tekton/` | Present on `origin/main` |
| `ci-build.yaml` | **READY TO PUSH** | `.github/workflows/ci-build.yaml` | Checkout → `flake8` → `nosetests` (with Postgres service); push/merge to `main` |
| `Dockerfile` (root) | **READY TO PUSH** | `Dockerfile` | `python:3.9-slim`, `EXPOSE 8080`, `gunicorn service:app`; push/merge to `main` |
| All 16 Kanban / Lab Screenshots & 11 Text Outputs (`rest-*-done`, `ci-workflow-done`, `security-headers-done`, `kube-*`, `pipelinerun.txt`) | **COMPLETED — EVIDENCE PENDING** | `phase-3/devops-capstone/` | Not yet imported into repository; do not fabricate |
