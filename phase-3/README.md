# Phase 3 — Cloud-Native DevOps Engineering Portfolio

**Document Version**: `1.2.0`  
**Phase 3 Status**: **GitHub Actions CI + Docker + Kubernetes + Tekton/OpenShift CD capstone implementation completed.** *(Updated from: "Tekton CD implementation underway")*

---

## 1. Completed Hands-On Capstone Capabilities

The following areas were completed as hands-on course/lab work in the IBM DevOps Capstone environment (distinct from production enterprise experience and separate from Cornerstone/MCSQ Studio):

- Agile planning and user-story workflow
- REST API CRUD implementation
- Automated testing with `nosetests`
- Static code-quality checks using `Flake8`/`Pylint` configuration
- GitHub Actions Continuous Integration
- Build-status badge integration
- REST API security headers using `Flask-Talisman`
- CORS configuration
- Automated security-header/CORS testing
- Docker containerization
- Container image validation
- Kubernetes deployment
- Kubernetes Deployment/Pod/ReplicaSet/Service validation
- Automated Continuous Delivery using Tekton
- Buildah container-image build stage
- OpenShift/Kubernetes deployment automation
- `PipelineRun` execution and validation
- Git feature-branch and pull-request workflow
- Engineering evidence capture

---

## 2. DevOps Capstone — End-to-End Cloud-Native Delivery (Case Study)

### 1. Project Objective
Build, test, secure, containerize, and automate the delivery of a Python Flask Customer Accounts microservice (`devops-capstone-project`) using Agile planning, Test-Driven Development (TDD), GitHub Actions CI, Docker, Kubernetes, and Tekton/OpenShift CD.

### 2. Agile Planning
I organized delivery around user stories, story points, and Kanban pipelines (`New Issues`, `Product Backlog`, `Ice Box`, `Sprint Backlog`, `In Progress`, `Done`). Using `user-story.md`, `enhancement` and `technical debt` labels, and multiple sprint plans, I broke microservice and DevOps work into trackable increments.

### 3. REST API Development
I implemented and exercised the five core RESTful operations for Customer Accounts (`CREATE`, `LIST`, `READ`, `UPDATE`, `DELETE`) in `service/routes.py` following MVC separation with `service/models.py` and JSON error handlers in `service/common/error_handlers.py`.

### 4. Automated Testing and Code Quality
I used TDD (`RED → GREEN → REFACTOR`) with unit tests in `tests/test_routes.py` and `tests/test_models.py`, alongside `setup.cfg` rules for `nosetests`, `coverage` (`show_missing = True`), `Flake8`, and `Pylint`.

### 5. Continuous Integration
I implemented automated CI in GitHub Actions (`ci-build.yaml`) on feature branches and pull requests targeting `main`, surfacing build health via a `README.md` build status badge. *(GitHub Actions provided CI—linting and automated tests—not Continuous Deployment.)*

### 6. REST API Security
I applied application-layer HTTP hardening exercises using `Flask-Talisman` for security headers and CORS configuration, backed by automated security-header/CORS tests. This does not represent complete API security; authentication, OAuth/OIDC, scanning, RBAC, and NetworkPolicies remain future enhancements.

### 7. Containerization
I packaged the Flask application into an OCI container image using a `Dockerfile`, validated image metadata, and verified container execution on port `8080`.

### 8. Kubernetes Deployment
I deployed the containerized microservice to Kubernetes and validated the `Deployment → ReplicaSet → Pod → Service → Application Response` chain. Production-readiness controls (HPA, readiness/liveness probes, resource limits, persistent storage, NetworkPolicies) remain future enhancements.

### 9. Continuous Delivery
I built an automated Tekton CD pipeline on OpenShift (`cd-pipeline` branch) integrating `git-clone`, `flake8`, `nosetests` (with PostgreSQL service dependency check), `Buildah`, and `openshift-client`, capturing `PipelineRun` logs and deployment status.

### 10. Validation
Each stage was validated through unit tests, static linting, GitHub Actions CI runs, container/Kubernetes resource checks, and Tekton `PipelineRun` + OpenShift deployment verification.

### 11. Evidence Register
See [evidence-register/evidence-register.md](evidence-register/evidence-register.md) for the full capability-by-capability register distinguishing `VERIFIED` repository files from `COMPLETED-EVIDENCE-PENDING` lab artifacts.

### 12. Skills Demonstrated
See Section 4 (Phase 3 Skills Matrix) below.

### 13. Lessons Learned
- Small, test-first increments catch contract mismatches before CI or cluster deployment.
- Explicit Tekton workspace PVCs (`tekton/pvc.yml` / `tekton/pvc.yaml`) and `runAfter` ordering prevent pipeline race conditions.
- Verifying backing dependencies (such as PostgreSQL) before dependent test stages avoids misleading pipeline failures.
- Separating course-lab evidence from unimported artifacts keeps the engineering portfolio honest and auditable.

### 14. Production-Readiness Gaps
Key gaps between the capstone environment and production include OpenTelemetry + IBM Instana observability, SLIs/SLOs/error budgets, controlled incident exercises, Argo CD GitOps, advanced security (authN/authZ, SAST/DAST, image/dependency scanning, RBAC, NetworkPolicies, secrets lifecycle), Kubernetes probes/HPA/resource limits, and separate Cornerstone/MCSQ Studio integration.

### 15. Next Evolution
Extend the verified CI/CD baseline with OpenTelemetry instrumentation, Instana telemetry, SLI/SLO reliability gates, GitOps reconciliation with Argo CD, and controlled rollback validation.

---

## 3. Implemented Engineering Flow

```text
User Story
→ Product Backlog
→ Sprint Backlog
→ Development
→ REST API CRUD
→ Automated Tests
→ Code Quality Checks
→ GitHub Actions CI
→ Security Headers / CORS
→ Docker Image
→ Kubernetes Deployment
→ Tekton CD Pipeline
→ Buildah Image Build
→ OpenShift/Kubernetes Deployment
→ Validation
→ Pull Request / Merge
→ Evidence Capture
→ Story Done
```

| Stage | Purpose |
|---|---|
| **User Story** | Captures user-facing behavior and acceptance criteria in a structured template (`user-story.md`). |
| **Product Backlog** | Collects and prioritizes all candidate stories and technical debt items. |
| **Sprint Backlog** | Scopes committed work for the active sprint with story-point estimates. |
| **Development** | Isolates changes on feature branches (e.g., `feature/sprint-1-rest-tdd`, `cd-pipeline`). |
| **REST API CRUD** | Implements `CREATE`, `LIST`, `READ`, `UPDATE`, and `DELETE` endpoints in Flask. |
| **Automated Tests** | Validates expected API and model behavior via `nosetests` / `unittest`. |
| **Code Quality Checks** | Enforces style, syntax, and complexity standards via `Flake8` and `Pylint` (`setup.cfg`). |
| **GitHub Actions CI** | Runs automated lint and test checks on pushes and pull requests. |
| **Security Headers / CORS** | Hardens HTTP responses at the application layer with `Flask-Talisman` and CORS. |
| **Docker Image** | Packages the service and runtime dependencies into a reproducible container image. |
| **Kubernetes Deployment** | Runs the containerized service via `Deployment`, `ReplicaSet`, `Pod`, and `Service`. |
| **Tekton CD Pipeline** | Orchestrates clone, lint, test, build, and deploy tasks declaratively in-cluster. |
| **Buildah Image Build** | Builds the OCI container image inside the cluster without a Docker daemon. |
| **OpenShift/Kubernetes Deployment** | Applies deployment updates via `openshift-client`. |
| **Validation** | Confirms `PipelineRun` success, Pod/Service health, and live application responses. |
| **Pull Request / Merge** | Reviews and merges validated feature-branch work into `main`. |
| **Evidence Capture** | Records logs (`pipelinerun.txt`) and Kanban/terminal screenshots for auditability. |
| **Story Done** | Transitions the verified story to **Done** on the Kanban board. |

---

## 4. Phase 3 Skills Matrix (Hands-On Course/Lab Experience)

| Skill Area | Status | Scope |
|---|---|---|
| Agile planning & user-story management | COMPLETED | Hands-on capstone/lab |
| REST CRUD & Python service testing | COMPLETED | Hands-on capstone/lab |
| `nosetests` & `Flake8` | COMPLETED | Hands-on capstone/lab |
| Git/GitHub, feature branches & pull requests | COMPLETED | Hands-on capstone/lab |
| GitHub Actions CI | COMPLETED | Hands-on capstone/lab |
| Application security headers & CORS | COMPLETED | Hands-on capstone/lab |
| Docker & container image builds | COMPLETED | Hands-on capstone/lab |
| Kubernetes Deployments, Pods, ReplicaSets & Services | COMPLETED | Hands-on capstone/lab |
| Tekton, Tekton Catalog, Buildah & `openshift-client` | COMPLETED | Hands-on capstone/lab |
| Automated CD, deployment validation & pipeline troubleshooting/evidence capture | COMPLETED | Hands-on capstone/lab |

---

## 5. Remaining Gaps (PLANNED / NOT YET VERIFIED)

- **A. OpenTelemetry Implementation**: Application instrumentation, Collector configuration, emitted metrics, emitted traces, context propagation evidence.
- **B. IBM Instana Implementation**: Monitored application, application/service perspective, actual traces, dependency evidence, alert evidence, investigation evidence.
- **C. Reliability Engineering**: SLIs, SLOs, error budgets, alert strategy, reliability dashboard.
- **D. Incident Exercise**: Controlled fault, detection, telemetry correlation, diagnosis, remediation, recovery validation, post-incident review.
- **E. GitOps**: Argo CD, desired-state repository, reconciliation evidence, rollback demonstration.
- **F. Advanced Security**: Authentication/authorization, CI/CD security scanning, dependency scanning, container image scanning, Kubernetes RBAC, NetworkPolicy, secrets lifecycle.
- **G. Kubernetes Production-Readiness Controls**: Readiness probes, liveness probes, resource requests/limits, HPA where appropriate, persistence/backup design.
- **H. Cornerstone Integration**: Kept strictly separate from the IBM capstone environment; Cornerstone/MCSQ Studio does not inherit these capabilities until implemented and verified there independently.

---

## 6. Phase 3 Architecture: Current vs. Target

### CURRENT (Completed / Verified Learning Architecture)
```text
Agile Planning
→ REST API
→ Tests / Lint
→ GitHub Actions CI
→ REST Security
→ Docker
→ Kubernetes
→ Tekton CD
→ OpenShift/Kubernetes Deployment
→ Validation
```

### TARGET (Planned Phase 3 Extension — Not Yet Implemented)
```text
Current Pipeline
→ OpenTelemetry
→ Instana
→ Metrics + Logs + Traces
→ Golden Signals
→ SLI/SLO
→ Error Budget
→ Reliability Gate
→ GitOps / Argo CD
→ Controlled Rollback
```

---

## 7. Version History

| Version | Changelog Entry |
|---|---|
| `1.0.0` | Initial Phase 3 baseline (`Tekton CD implementation underway`). |
| `1.1.0` | Recorded completion of `P6 — Automated CD DevOps Pipeline` lab. |
| `1.2.0` | Expanded Phase 3 with completed DevOps Capstone engineering evidence covering Agile planning, REST CRUD development, automated testing and linting, GitHub Actions CI, Flask-Talisman/CORS security controls, Docker containerization, Kubernetes deployment, and Tekton/OpenShift automated Continuous Delivery. Refined remaining Phase 3 gaps around observability, reliability, GitOps, advanced security, and Cornerstone integration. |
