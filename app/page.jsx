export default function Page() {
  return (
    <article>
      <h1>Project Briefing: Assessing Standardised Cloud Orchestration for Migration Efficiency</h1>
      <p className="small">Research topic: To what extent do standardised cloud orchestration models reduce performance overhead and operational expenses during workload migration between major public cloud platforms?</p>

      <h2>Overview & Aim</h2>
      <p>
        This project investigates whether adopting standardised orchestration models (e.g., Kubernetes-based abstractions,
        declarative infrastructure and application definitions) measurably reduces performance overhead and operational
        expenses during cross-cloud workload migration (AWS, Azure, Google Cloud). We will measure the runtime impact on
        latency/throughput and quantify operational effort and cost across provisioning, configuration, deployment, and
        steady-state operations.
      </p>

      <h2>Proposed Development/Research</h2>
      <p>
        We will build a portable reference stack comprising: (1) a representative microservice benchmark (stateful and
        stateless tiers), (2) a standardised orchestration layer using Kubernetes with a uniform deployment model
        (Helm/OAM), GitOps pipelines, and (optionally) Crossplane for cloud resource composition, and (3) IaC baselines
        for each cloud. We will execute controlled migrations and failback scenarios between clouds, capturing SLO
        adherence, cold/warm start behaviors, autoscaling dynamics, and end-to-end operator time/cost.
      </p>

      <h2>Stakeholders & Anticipated Benefits</h2>
      <ul>
        <li><strong>Platform Engineering</strong>: Reduced drift and fewer bespoke runbooks; faster migrations via reusable blueprints.</li>
        <li><strong>FinOps/Cost Owners</strong>: Clear cost deltas for orchestration choices; visibility into OpEx trade-offs.</li>
        <li><strong>SRE/Operations</strong>: Lower toil from consistent pipelines and health models; simpler rollback/failover.</li>
        <li><strong>Security/Governance</strong>: Policy-as-code portability across clouds; improved auditability.</li>
        <li><strong>Product Owners</strong>: Reduced migration lead time and risk; predictable performance envelopes.</li>
      </ul>

      <h2>Supporting Literature</h2>
      <ul>
        <li>NIST SP 800-145: The NIST Definition of Cloud Computing ? <a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf" target="_blank" rel="noreferrer">link</a></li>
        <li>Burns et al., ?Borg, Omega, and Kubernetes,? ACM Queue ? <a href="https://queue.acm.org/detail.cfm?id=2898444" target="_blank" rel="noreferrer">link</a></li>
        <li>CNCF Annual Surveys (cloud-native, multi-cloud trends) ? <a href="https://www.cncf.io/reports/" target="_blank" rel="noreferrer">link</a></li>
        <li>HashiCorp State of Cloud Strategy (multi-cloud drivers, skills/costs) ? <a href="https://www.hashicorp.com/state-of-cloud-strategy" target="_blank" rel="noreferrer">link</a></li>
        <li>Crossplane: Control-plane for cloud resources ? <a href="https://www.crossplane.io/" target="_blank" rel="noreferrer">link</a></li>
        <li>Open Application Model (OAM): App-centric portability ? <a href="https://oam.dev/" target="_blank" rel="noreferrer">link</a></li>
        <li>Service Mesh Performance (SMP) for measuring mesh overhead ? <a href="https://smp-spec.io/" target="_blank" rel="noreferrer">link</a></li>
      </ul>

      <h2>Resource Requirements</h2>
      <ul>
        <li>Three managed Kubernetes clusters (EKS, AKS, GKE) with comparable node classes; 2?3 nodes each.</li>
        <li>CI/CD runner (GitHub Actions or equivalent) with GitOps tooling (Argo CD/Flux).</li>
        <li>Benchmark workloads (e.g., Hipster Shop or Sock Shop), load generator (k6/Locust), tracing (OpenTelemetry).</li>
        <li>Cost and time tracking: cloud billing exports, FinOps tagging, and operator effort logging.</li>
      </ul>

      <h2>Method & Measurements</h2>
      <ul>
        <li><strong>Performance</strong>: p50/p95 latency, throughput, pod startup, scaling convergence, and resource overhead (CPU/memory).</li>
        <li><strong>Reliability</strong>: SLO error budgets during/after migration; controlled fault injections.</li>
        <li><strong>Operational Expense</strong>: Provisioning time, change lead time, MTTR, runbook steps, and cloud-native service costs.</li>
        <li><strong>Portability Index</strong>: Degree of change in manifests/pipelines to move across clouds.</li>
      </ul>

      <h2>Development Plan & Milestones</h2>
      <ul>
        <li><strong>Week 1</strong>: Finalise architecture, select workloads, establish clusters and baseline IaC.</li>
        <li><strong>Week 2</strong>: Implement standardised orchestration (Helm/OAM), GitOps, and Crossplane compositions.</li>
        <li><strong>Week 3</strong>: Instrumentation (k6, OpenTelemetry), define metrics and data collection pipelines.</li>
        <li><strong>Week 4</strong>: Execute migrations (A?B, B?C, C?A), collect performance and OpEx data.</li>
        <li><strong>Week 5</strong>: Analyse results, quantify benefits/overheads, sensitivity analysis by feature toggles.</li>
        <li><strong>Week 6</strong>: Produce decision playbook, reusable blueprints, and executive readout.</li>
      </ul>

      <h2>Expected Outcome</h2>
      <p>
        We expect standardised orchestration to reduce operator toil and change lead time, and to improve repeatability of
        migrations. Performance overhead is anticipated to be modest and largely attributable to optional layers (e.g.,
        service mesh, dynamic policy controllers). The project will deliver a quantified trade-off model enabling stakeholders
        to decide when the portability gains outweigh overheads and how to configure the stack for optimal cost-performance.
      </p>
    </article>
  );
}
