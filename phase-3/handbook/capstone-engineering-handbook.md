# Phase 3 Capstone Engineering Handbook

This handbook documents the engineering implementation completed in the IBM DevOps Capstone environment. Each section separates completed hands-on course/lab work from future production enhancements.

---

## 1. Agile & Project Management

- **What problem did this solve?** Provided structured backlog prioritization, sprint scoping, and traceable delivery status instead of ad-hoc coding.
- **What did I implement?** User-story templates (`user-story.md`), `New Issues`, `Product Backlog` / `Ice Box`, `Sprint Backlog`, `technical debt` and `enhancement` labels, multiple sprint plans (`sprint2-plan`, `sprint3-plan`), branch-based development, pull requests, and story transitions to **Done**.
- **How does it work?** Stories enter `New Issues` from `user-story.md`, are prioritized into `Product Backlog` or `Ice Box`, labeled and estimated for `Sprint Backlog`, developed on feature branches, reviewed via pull requests, and moved to `Done` after validation.
- **What technology did I use?** GitHub Issues, GitHub Projects Kanban board, Git branches, Pull Requests.
- **What evidence exists?** `.github/ISSUE_TEMPLATE/user-story.md` (`VERIFIED` in repo); `Planning-userstories-done`, `planning-productbacklog-done`, `planning-labels-done`, `planning-kanban-done`, `rest-techdebt-done`, `sprint2-plan`, `sprint3-plan`, `ci-kanban-done`, `security-kanban-done`, `kube-docker-done`, `kube-kubernetes-done`, `cd-pipeline-done` (*"Completed in capstone/lab — evidence pending repository import."*).
- **What did I learn?** Clear acceptance criteria and explicit `technical debt` labeling keep infrastructure and security tasks visible alongside feature stories.
- **What would need to change for production?** Enforce branch-protection rules, required code owners, and automated issue-to-PR status transitions.

---

## 2. REST API Implementation

- **What problem did this solve?** Exposed a persistent Customer Accounts service over standard HTTP/JSON semantics.
- **What did I implement?** All five REST operations in `service/routes.py`: `CREATE` (`POST /accounts`), `LIST` (`GET /accounts`), `READ` (`GET /accounts/<int:account_id>`), `UPDATE` (`PUT /accounts/<int:account_id>`), and `DELETE` (`DELETE /accounts/<int:account_id>`).
- **How does it work?** Routes delegate persistence to `Account` in `service/models.py`, validate `Content-Type`, and return consistent JSON errors (`400`, `404`, `405`, `415`) via `service/common/error_handlers.py`.
- **What technology did I use?** Python, Flask, Flask-SQLAlchemy.
- **How did I validate it?** Automated unit tests in `tests/test_routes.py` plus capstone REST exercises (`rest-create-done`, `rest-list-done`, `rest-read-done`, `rest-update-done`, `rest-delete-done`).
- **What evidence exists?** `service/routes.py`, `service/models.py`, `tests/test_routes.py` (`VERIFIED`); `rest-create-done` through `rest-delete-done` (*"Completed in capstone/lab — evidence pending repository import."*).
- **What did I learn?** Deriving route contracts from existing models and error handlers prevents inconsistent status codes and response shapes.
- **What would need to change for production?** Add pagination on `LIST`, schema validation (e.g., Marshmallow/Pydantic), rate limiting, and audit logging.

---

## 3. Testing and Code Quality

- **What problem did this solve?** Prevented regressions and style drift before code reached CI or cluster deployment.
- **What did I implement?** `nosetests` execution, coverage configuration (`show_missing = True`), `Flake8`, and `Pylint` configuration in `setup.cfg`, plus pipeline-based linting and testing.
- **How does it work?**
  - **Lint** → identifies code-quality and style issues early.
  - **Test** → validates expected application behavior against isolated test data.
- **What technology did I use?** `nosetests`, `coverage`, `Flake8`, `Pylint`, `setup.cfg`.
- **What evidence exists?** `setup.cfg`, `tests/test_routes.py`, `tests/test_models.py` (`VERIFIED`). *(Complete test coverage is not claimed beyond what is explicitly measured.)*
- **What did I learn?** Centralizing lint and coverage settings in `setup.cfg` keeps local runs and CI/CD pipeline stages aligned.
- **What would need to change for production?** Add integration tests against ephemeral PostgreSQL, mutation/contract testing, and mandatory coverage gates in CI.

---

## 4. Continuous Integration

- **What problem did this solve?** Automated lint and test verification on every push and pull request before merging to `main`.
- **What did I implement?** GitHub Actions CI workflow (`ci-build.yaml`), build status badge integration in `README.md`, and the `feature branch → pull request → main` workflow. *(GitHub Actions was used for CI only, not Continuous Deployment.)*
- **How does it work?**
  ```text
  Developer → Git Branch → Push / Pull Request → GitHub Actions → Code Quality → Tests → Build Status
  ```
- **What technology did I use?** GitHub, GitHub Actions.
- **What evidence exists?** `ci-build.yaml`, `ci-workflow-done`, `README.md` build status badge, `ci-kanban-done` (*"Completed in capstone/lab — evidence pending repository import."*).
- **What did I learn?** Fast CI feedback on pull requests prevents broken code from reaching `main` or downstream CD pipelines.
- **What would need to change for production?** Add dependency/SAST scanning, signed build artifacts, and required status checks on `main`.

---

## 5. REST API Security Controls

- **What problem did this solve?** Reduced common browser and transport-layer risks at the Flask application boundary.
- **What did I implement?** Application-layer hardening exercises using `Flask-Talisman` for HTTP security headers and CORS configuration, plus automated tests validating security-header and CORS behavior.
- **How does it work?** `Flask-Talisman` injects protective HTTP headers on responses and CORS controls cross-origin access; unit tests assert header presence and CORS behavior.
- **What technology did I use?** `Flask-Talisman`, Flask-CORS, Python unit tests.
- **What evidence exists?** `init.py` (Talisman/CORS additions), `security-headers-done`, `security-kanban-done`, `security-code-done` (*"Completed in capstone/lab — evidence pending repository import."*).
- **Important Scope Note**: Talisman and CORS demonstrate application-layer hardening exercises only and **do not** provide complete API security. Future enhancements remain separate: Authentication, Authorization, OAuth/OIDC, secrets lifecycle management, dependency vulnerability scanning, SAST, DAST, container image scanning, Kubernetes RBAC, NetworkPolicies, and runtime security controls.

---

## 6. Container Engineering

- **What problem did this solve?** Eliminated environment drift between local development and Kubernetes/OpenShift clusters.
- **What did I implement?** Containerized the microservice using a `Dockerfile`, built and tagged the container image, inspected image metadata, and launched the application on port `8080`.
- **How does it work?**
  ```text
  Application Source → Dockerfile → Image → Container
  ```
- **What technology did I use?** Docker, `Dockerfile`.
- **What evidence exists?** `Dockerfile`, `kube-images`, `kube-app-output`, `kube-docker-done` (*"Completed in capstone/lab — evidence pending repository import."*).
- **What did I learn?** Explicit port exposure and reproducible dependency installation in a `Dockerfile` are prerequisites for Kubernetes scheduling.
- **What would need to change for production?** Multi-stage builds, non-root runtime user, pinned base-image digests, and automated container vulnerability scanning.

---

## 7. Kubernetes Application Deployment

- **What problem did this solve?** Ran the containerized microservice declaratively with cluster service discovery.
- **What did I implement?** Deployed the Docker image to Kubernetes and validated:
  ```text
  Docker Image → Kubernetes Deployment → ReplicaSet → Pod → Service → Application Response
  ```
- **What technology did I use?** Kubernetes (`Deployment`, `ReplicaSet`, `Pod`, `Service`).
- **What evidence exists?** `kube-deploy-accounts`, `kube-kubernetes-done`, `kube-app-output`, and Kubernetes manifests (*"Completed in capstone/lab — evidence pending repository import."*).
- **Scope Note**: This demonstrates practical exposure to Deployments, Pods, ReplicaSets, Services, and application validation. HPA, readiness probes, liveness probes, persistent storage, resource limits, and NetworkPolicies were **not** claimed unless separate evidence is imported.

---

## 8. P6 — Automated CD DevOps Pipeline

- **What problem did this solve?** Automated the full path from source commit to OpenShift cluster deployment.
- **What did I implement?** On branch `cd-pipeline`, I configured the Tekton workspace/PVC (`tekton/pvc.yml`), installed `git-clone`, set `GITHUB_ACCOUNT`, validated an initial `PipelineRun`, added `Flake8` linting, added the `Nose`/`nosetests` task in `tasks.yaml` with dependency ordering, verified the PostgreSQL service dependency, added `Buildah` image build and `openshift-client` deployment in `tekton/pipeline.yaml`, executed the full `PipelineRun`, validated deployment, opened a PR into `main`, captured `pipelinerun.txt`, and moved the story to **Done**.
- **How does it work?**
  ```text
  Git Repository → git-clone → flake8 → nosetests → Buildah → openshift-client → OpenShift/Kubernetes Deployment → Validation
  ```
- **What evidence exists?** `tekton/pvc.yaml` (`tekton/pvc.yml` in lab), `tekton/pipeline.yaml`, `tekton/tasks.yaml` (`VERIFIED` in repo); `pipelinerun.txt`, `cd-pipeline-done.jpeg`/`.png`, branch `cd-pipeline`, and PR into `main` (*"Completed in capstone/lab — evidence pending repository import."*).
- **What did I learn?** Declarative task dependencies and backing-service readiness checks are critical for reliable in-cluster CD.
- **What would need to change for production?** Separate build and deploy credentials, image signing, automated rollback, SLI/SLO gates, and GitOps reconciliation via Argo CD.
