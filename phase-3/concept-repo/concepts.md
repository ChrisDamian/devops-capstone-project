# Phase 3 Concept Repository

## Agile & Delivery Workflow
- **User Story & Template (`user-story.md`)**: Structured issue format (`As a / I need / So that`, Details & Assumptions, Gherkin Acceptance Criteria) capturing testable requirements.
- **Product Backlog / Ice Box / Sprint Backlog**: Prioritized queues separating long-term ideas (`Ice Box`), ready backlog items (`Product Backlog`), and committed sprint scope (`Sprint Backlog`).
- **Labels (`enhancement`, `technical debt`)**: Categorization tags that keep infrastructure, security, and refactoring work visible alongside feature stories.
- **Feature Branch & Pull Request Workflow**: Isolating changes on dedicated branches (`feature/*`, `cd-pipeline`) and gating merges into `main` through review and CI checks.

## REST API, Testing & Quality
- **REST CRUDL (`CREATE`, `LIST`, `READ`, `UPDATE`, `DELETE`)**: Resource-oriented HTTP endpoints (`POST`, `GET`, `PUT`, `DELETE`) backed by persistent models and consistent status codes.
- **`nosetests` & `setup.cfg`**: Python test runner and centralized configuration for verbosity, coverage (`show_missing = True`), `Flake8`, and `Pylint`.
- **Lint vs. Test**: Linting (`Flake8`, `Pylint`) identifies code-quality/style issues; automated testing (`nosetests`) validates expected application behavior.

## Continuous Integration & Application Security
- **Continuous Integration (GitHub Actions)**: Automated workflow (`ci-build.yaml`) triggered on push/PR that runs linting and unit tests and reports status via a `README.md` badge.
- **Flask-Talisman & CORS**: Application-layer HTTP hardening controls that set protective response headers and restrict cross-origin requests (distinct from full authN/authZ, scanning, or cluster security).

## Containers, Kubernetes & Tekton CD
- **Containerization (`Dockerfile`, Image, Container)**: Packaging application source and dependencies into a portable OCI image and running it on port `8080`.
- **Kubernetes Primitives (`Deployment`, `ReplicaSet`, `Pod`, `Service`)**: Declarative workload management, replica maintenance, container execution, and stable network routing.
- **Continuous Delivery (Tekton)**: Kubernetes-native CD using `Task`, `Pipeline`, `PipelineRun`, `Workspace/PVC`, `Tekton Catalog` (`git-clone`), `Buildah`, and `openshift-client`.
- **PostgreSQL Service Dependency**: Backing database service/Pod that must be available before dependent test stages execute.
- **Pipeline Logs & Deployment Validation**: Capturing `pipelinerun.txt` and verifying OpenShift/Kubernetes deployment health after rollout.

## Planned Phase 3 Target Concepts (Not Yet Implemented)
- **Observability (OpenTelemetry & IBM Instana)**: Application instrumentation, Collector configuration, metrics, logs, traces, and context propagation.
- **Reliability Engineering (SLI / SLO / Error Budget)**: Quantitative service-level indicators, objectives, error budgets, and reliability gates.
- **GitOps (Argo CD)**: Declarative desired-state reconciliation and controlled rollback from Git.
