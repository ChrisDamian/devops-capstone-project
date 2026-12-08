# Phase 3: CI/CD Technical Learning & Implementation Log

**Document Version**: `1.2.0`  
**Phase 3 Status**: **GitHub Actions CI + Docker + Kubernetes + Tekton/OpenShift CD capstone implementation completed.** *(Updated from: "Tekton CD implementation underway"; full portfolio in [phase-3/README.md](../phase-3/README.md))*

---

## A. Progress Tracker

| Track Item | Status | Notes |
|---|---|---|
| **Automated CD Pipeline with Tekton/OpenShift** | **COMPLETED** | Completed in `P6 — Automated CD DevOps Pipeline` lab on branch `cd-pipeline` |
| GitOps with Argo CD | Future Phase 3 Enhancement | Planned architecture; not yet implemented |
| OpenTelemetry instrumentation | Future Phase 3 Enhancement | Planned architecture; not yet implemented |
| Instana integration | Future Phase 3 Enhancement | Planned architecture; not yet implemented |
| SLI/SLO quality gates | Future Phase 3 Enhancement | Planned architecture; not yet implemented |
| Automated security scanning | Future Phase 3 Enhancement | Planned architecture; not yet implemented |
| Automated rollback | Future Phase 3 Enhancement | Planned architecture; not yet implemented |
| Cornerstone production pipeline | Future Phase 3 Enhancement | Planned architecture; not yet implemented |

---

## B. Lab Register

### P6 — Automated CD DevOps Pipeline

- **Objective**: Build, configure, and execute an end-to-end automated Continuous Delivery (CD) pipeline in Tekton and OpenShift for the Customer Accounts microservice so that code changes are cloned, linted, unit-tested, containerized, deployed, and verified automatically.
- **Environment**: IBM Developer Skills Network Cloud IDE with OpenShift / Kubernetes cluster, PostgreSQL service/Pod, and GitHub (`cd-pipeline` branch → `main`).
- **Technologies Used**: Tekton Pipelines, Tekton Catalog (`git-clone`), Tekton `Task` / `Pipeline` / `PipelineRun`, Kubernetes PersistentVolumeClaim (`tekton/pvc.yml` / `tekton/pvc.yaml`), `flake8`, `nosetests`, `Buildah`, `openshift-client`, OpenShift, PostgreSQL, Git & GitHub Pull Requests.
- **Tasks Completed**:
  1. I moved the user story *"Create a CD Pipeline to automate deployment to Kubernetes"* from **Sprint Backlog** to **In Progress** and assigned it to myself.
  2. I created and worked from the `cd-pipeline` development branch.
  3. I ran the existing `nosetests` test suite and verified that the tests passed before pipeline development.
  4. I created the Tekton workspace/PVC using `tekton/pvc.yml` (stored in this repository as `tekton/pvc.yaml`) and created the initial pipeline using `tekton/pipeline.yaml`.
  5. I installed the `git-clone` task from the Tekton Catalog.
  6. I configured the `GITHUB_ACCOUNT` environment variable with my required GitHub account details.
  7. I executed the initial Tekton `PipelineRun` and verified that the initial pipeline definition worked.
  8. I installed `flake8` in the Kubernetes/OpenShift workspace.
  9. I added and executed a lint task using `flake8` in `pipeline.yaml`.
  10. I added the Nose/`nosetests` task definition to `tasks.yaml`.
  11. I applied the Nose task configuration to the cluster and verified that the task was created.
  12. I added the automated test task to `pipeline.yaml` and configured its dependency/order relative to the clone task.
  13. I verified that the PostgreSQL service and Pod were available before executing the dependent pipeline stages.
  14. I added the Buildah task/configuration to `pipeline.yaml` to build the container image.
  15. I added the `openshift-client` task to deploy the built image to the OpenShift environment.
  16. I applied the completed pipeline changes to the OpenShift/Kubernetes cluster.
  17. I executed the complete pipeline and validated both `PipelineRun` status and application deployment status.
  18. I committed and pushed the completed CD pipeline work and created a pull request from `cd-pipeline` into `main`.
  19. I captured the pipeline execution logs in `pipelinerun.txt`.
  20. I moved the story *"Create a CD Pipeline to automate deployment to Kubernetes"* to **Done** and captured the final Kanban board as `cd-pipeline-done.jpeg` or `cd-pipeline-done.png`.
- **Pipeline Architecture**: See Section C below.
- **Validation Performed**: Pre-pipeline `nosetests` run, initial `PipelineRun` verification, cluster verification of the applied Nose task, PostgreSQL service/Pod readiness check, full `PipelineRun` status check, OpenShift deployment status validation, and log capture in `pipelinerun.txt`.
- **Evidence Generated**: See Section D below.
- **Skills Demonstrated**: See Section F below.
- **Lessons Learned**:
  - Defining explicit task dependencies (`runAfter`) and shared workspace PVCs prevents race conditions between `git-clone`, `flake8`, `nosetests`, `Buildah`, and `openshift-client`.
  - Dependent test stages require verifying that backing services (such as the PostgreSQL service and Pod) are healthy before running a `PipelineRun`.
  - Capturing `pipelinerun.txt` and deployment status outputs provides reproducible engineering evidence rather than relying on memory.
- **Next Enhancements** *(future architecture I intend to build later, not yet completed)*:
  - GitOps with Argo CD
  - OpenTelemetry instrumentation and Instana integration
  - SLI/SLO quality gates, automated security scanning, automated rollback, and the Cornerstone production pipeline

---

## C. Pipeline Architecture

```text
Git repository
  → git-clone
  → flake8 lint
  → nosetests
  → Buildah container build
  → OpenShift deployment
  → deployment validation
```

| Stage | Contribution |
|---|---|
| **Git repository** | Holds the source code, tests, Dockerfile, and Tekton definitions on the `cd-pipeline` feature branch. |
| **git-clone** | Checks out the target repository revision into the shared Tekton workspace/PVC so downstream tasks operate on identical source files. |
| **flake8 lint** | Enforces Python code style and syntax checks early in the pipeline, failing fast before tests or image builds run. |
| **nosetests** | Executes the automated unit test suite against the cloned code (with PostgreSQL service availability verified) to validate application behavior. |
| **Buildah container build** | Builds the OCI container image from the tested application without requiring a privileged Docker daemon. |
| **OpenShift deployment** | Uses `openshift-client` to apply manifests and deploy the newly built image into the OpenShift cluster. |
| **deployment validation** | Confirms that both the `PipelineRun` completed successfully and the deployed OpenShift application/Pod status is healthy. |

---

## D. Evidence Register

| Artifact / Evidence | Repository Status / Location |
|---|---|
| `tekton/pvc.yml` | Present in repository as [tekton/pvc.yaml](tekton/pvc.yaml) *(lab prompt references `tekton/pvc.yml`)* |
| `tekton/pipeline.yaml` | Present in repository at [tekton/pipeline.yaml](tekton/pipeline.yaml) |
| `tasks.yaml` | Present in repository at [tekton/tasks.yaml](tekton/tasks.yaml) |
| `pipelinerun.txt` | Completed in lab — evidence file pending repository import. |
| `cd-pipeline-done.jpeg` or `cd-pipeline-done.png` | Completed in lab — evidence file pending repository import. |
| Git branch `cd-pipeline` | Completed in lab — evidence file pending repository import. |
| Pull request into `main` | Completed in lab — evidence file pending repository import. |
| `PipelineRun` status/output | Completed in lab — evidence file pending repository import. |
| OpenShift deployment status | Completed in lab — evidence file pending repository import. |

---

## E. Concept Repository

- **Continuous Delivery**: Automated software delivery practice where every validated change is built, tested, and ready for deployment to a target environment.
- **Tekton**: Kubernetes-native CI/CD framework for defining declarative pipelines as custom resources.
- **Task**: A reusable Tekton resource defining a sequence of container `steps` to perform one CI/CD job (e.g., lint, test, build).
- **Pipeline**: A Tekton resource that composes multiple `Task`s into an ordered, dependency-aware workflow.
- **PipelineRun**: An execution instance of a `Pipeline` that binds parameters, workspaces, and service accounts to run the workflow.
- **Workspace/PVC**: Shared storage backed by a Kubernetes PersistentVolumeClaim (`tekton/pvc.yml` / `tekton/pvc.yaml`) allowing tasks in a `PipelineRun` to share cloned source code and build artifacts.
- **Tekton Catalog**: Community repository of reusable, pre-built Tekton `Task` definitions.
- **git-clone**: Tekton Catalog task that clones a Git repository into a pipeline workspace.
- **flake8**: Python linting tool used in the pipeline to check style, syntax, and complexity rules before tests run.
- **automated testing**: Running `nosetests` automatically inside the pipeline to verify microservice behavior on every run.
- **task dependencies**: Ordering rules (such as `runAfter`) ensuring `flake8`, `nosetests`, `Buildah`, and `openshift-client` execute in the required sequence after `git-clone`.
- **Buildah**: Daemonless container image builder used inside Tekton to build OCI images from a `Dockerfile`.
- **container image build**: Packaging the tested Python Flask microservice and dependencies into a versioned container image.
- **openshift-client**: Tekton task wrapping the `oc` CLI to deploy and manage resources on an OpenShift cluster.
- **automated deployment**: Deploying the newly built container image to OpenShift directly from the pipeline without manual `kubectl`/`oc` steps.
- **OpenShift**: Enterprise Kubernetes platform hosting the Tekton pipeline, PostgreSQL dependency, and deployed microservice.
- **PostgreSQL service dependency**: Backing database service and Pod that must be running and reachable before dependent test/application stages execute.
- **feature branch workflow**: Isolating CD pipeline development on the `cd-pipeline` branch rather than committing directly to `main`.
- **pull request**: Formal code-review and merge mechanism from `cd-pipeline` into `main` after pipeline validation.
- **pipeline logs**: Captured `PipelineRun` execution output (`pipelinerun.txt`) used to audit and troubleshoot stage results.
- **deployment validation**: Verifying both `PipelineRun` completion status and OpenShift application deployment readiness after rollout.

---

## F. Skills Demonstrated

This lab demonstrates practical hands-on experience (within a course lab environment, distinct from production operations) in:
- Git feature-branch workflow
- automated linting
- automated testing
- Tekton pipeline design
- Kubernetes/OpenShift workspaces
- container image building with Buildah
- automated OpenShift deployment
- deployment verification
- pipeline troubleshooting
- delivery evidence capture

---

## G. Phase 3 Status

- **Current Status**: **GitHub Actions CI + Docker + Kubernetes + Tekton/OpenShift CD capstone implementation completed.**
- **Future Phase 3 Enhancements** *(not yet completed; planned for later phases)*:
  - GitOps with Argo CD
  - OpenTelemetry instrumentation
  - Instana integration
  - SLI/SLO quality gates
  - automated security scanning
  - automated rollback
  - Cornerstone production pipeline

---

## H. Version History

| Version | Date | Summary of Changes |
|---|---|---|
| `1.0.0` | 2026-12-08 | Initial Phase 3 planning baseline (`Tekton CD implementation underway`) |
| `1.1.0` | 2026-12-08 | Completed `P6 — Automated CD DevOps Pipeline` lab; updated Phase 3 status to `Tekton/OpenShift automated CD pipeline completed.`, added Progress Tracker, Lab Register, Pipeline Architecture, Evidence Register, Concept Repository, and Skills Demonstrated |
| `1.2.0` | — | Expanded Phase 3 with completed DevOps Capstone engineering evidence covering Agile planning, REST CRUD development, automated testing and linting, GitHub Actions CI, Flask-Talisman/CORS security controls, Docker containerization, Kubernetes deployment, and Tekton/OpenShift automated Continuous Delivery. Refined remaining Phase 3 gaps around observability, reliability, GitOps, advanced security, and Cornerstone integration. |
