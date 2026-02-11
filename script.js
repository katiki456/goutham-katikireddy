const experienceData = [
  {
    id: "walmart",
    company: "Walmart",
    role: "Systems & Infrastructure Engineer",
    period: "Jan 2025 - Present",
    highlights: [
      "Built reliability automation and diagnostics with Python + PowerShell",
      "Scaled CI/CD and GitOps patterns for 100+ internal services",
      "Drove 99.99% uptime with observability and incident command workflows"
    ]
  },
  {
    id: "cvs",
    company: "CVS Health",
    role: "Senior Systems Engineer",
    period: "Dec 2021 - Dec 2024",
    highlights: [
      "Architected EKS/AKS platform for 200+ microservices",
      "Built Kafka/Spark/Airflow data systems handling 50M+ events/day",
      "Led VCF modernization across 1,200+ hosts with zero downtime"
    ]
  },
  {
    id: "amex",
    company: "American Express",
    role: "Infrastructure Engineer",
    period: "Jul 2015 - Nov 2021",
    highlights: [
      "Migrated 200+ workloads to AWS with hybrid connectivity",
      "Delivered 90% automation coverage through CI/CD + IaC",
      "Improved MTTR by 40% through scripting and response automation"
    ]
  }
];

const skillCategories = [
  {
    title: "Programming and APIs",
    skills: [
      { name: "Python", exp: ["walmart", "cvs", "amex"] },
      { name: "PowerShell", exp: ["walmart", "cvs", "amex"] },
      { name: "Bash", exp: ["walmart", "cvs", "amex"] },
      { name: "SQL", exp: ["walmart", "cvs", "amex"] },
      { name: "Go", exp: ["walmart", "cvs"] },
      { name: "Java", exp: ["amex"] },
      { name: "REST APIs", exp: ["walmart", "cvs", "amex"] },
      { name: "gRPC", exp: ["walmart", "cvs"] },
      { name: "Event-Driven Architecture", exp: ["walmart", "cvs", "amex"] }
    ]
  },
  {
    title: "Cloud Platforms",
    skills: [
      { name: "AWS EC2", exp: ["walmart", "cvs", "amex"] },
      { name: "AWS EKS", exp: ["walmart", "cvs"] },
      { name: "AWS Lambda", exp: ["walmart", "amex"] },
      { name: "AWS S3", exp: ["walmart", "cvs", "amex"] },
      { name: "AWS VPC", exp: ["walmart", "cvs", "amex"] },
      { name: "AWS IAM", exp: ["walmart", "cvs", "amex"] },
      { name: "CloudWatch", exp: ["walmart", "cvs", "amex"] },
      { name: "Direct Connect", exp: ["walmart", "amex"] },
      { name: "CloudFormation", exp: ["walmart", "amex"] },
      { name: "Azure AKS", exp: ["cvs"] },
      { name: "Azure ML", exp: ["cvs"] },
      { name: "Azure DevOps", exp: ["walmart", "cvs"] },
      { name: "AzureStack HCI", exp: ["cvs"] },
      { name: "Azure Arc", exp: ["cvs"] },
      { name: "GCP (Foundational)", exp: ["walmart"] }
    ]
  },
  {
    title: "Containers and Platform Engineering",
    skills: [
      { name: "Kubernetes", exp: ["walmart", "cvs"] },
      { name: "Docker", exp: ["walmart", "cvs", "amex"] },
      { name: "Helm", exp: ["walmart", "cvs"] },
      { name: "Service Mesh", exp: ["cvs"] },
      { name: "Envoy Proxy", exp: ["cvs"] },
      { name: "Istio", exp: ["cvs"] },
      { name: "Operators", exp: ["walmart", "cvs"] },
      { name: "Ingress Controllers", exp: ["cvs"] },
      { name: "GPU Scheduling", exp: ["walmart", "cvs"] }
    ]
  },
  {
    title: "Infrastructure as Code and Automation",
    skills: [
      { name: "Terraform", exp: ["walmart", "cvs", "amex"] },
      { name: "Ansible", exp: ["walmart", "cvs", "amex"] },
      { name: "GitOps", exp: ["walmart", "cvs"] },
      { name: "ArgoCD", exp: ["walmart", "cvs"] },
      { name: "GitHub Actions", exp: ["walmart", "cvs"] },
      { name: "Jenkins", exp: ["walmart", "cvs", "amex"] },
      { name: "GitLab CI", exp: ["walmart", "amex"] },
      { name: "Azure Pipelines", exp: ["walmart", "cvs"] },
      { name: "PowerCLI", exp: ["walmart", "cvs", "amex"] },
      { name: "vRealize Automation", exp: ["amex"] },
      { name: "vRealize Orchestrator", exp: ["amex"] }
    ]
  },
  {
    title: "Observability and Reliability Engineering",
    skills: [
      { name: "Prometheus", exp: ["walmart", "cvs"] },
      { name: "Grafana", exp: ["walmart", "cvs"] },
      { name: "Datadog", exp: ["walmart", "cvs"] },
      { name: "ELK Stack", exp: ["walmart", "cvs", "amex"] },
      { name: "Splunk", exp: ["walmart", "amex"] },
      { name: "Jaeger Tracing", exp: ["walmart", "cvs"] },
      { name: "PagerDuty", exp: ["walmart", "cvs"] },
      { name: "SLI/SLO", exp: ["walmart", "cvs"] },
      { name: "Error Budgets", exp: ["walmart", "cvs"] },
      { name: "Incident Management", exp: ["walmart", "cvs", "amex"] },
      { name: "RCA and Postmortems", exp: ["walmart", "cvs", "amex"] },
      { name: "Capacity Planning", exp: ["walmart", "cvs", "amex"] }
    ]
  },
  {
    title: "Systems, Virtualization, and Hardware",
    skills: [
      { name: "Linux (RHEL/CentOS/Ubuntu)", exp: ["walmart", "cvs", "amex"] },
      { name: "Windows Server", exp: ["walmart", "cvs", "amex"] },
      { name: "x86 Architecture", exp: ["walmart", "cvs", "amex"] },
      { name: "VMware vSphere/ESXi", exp: ["walmart", "cvs", "amex"] },
      { name: "VMware Cloud Foundation", exp: ["walmart", "cvs"] },
      { name: "vCenter", exp: ["walmart", "cvs", "amex"] },
      { name: "vSAN", exp: ["walmart", "cvs", "amex"] },
      { name: "NSX", exp: ["cvs", "amex"] },
      { name: "Nutanix AHV/Prism", exp: ["cvs"] },
      { name: "VxRail", exp: ["walmart", "cvs", "amex"] },
      { name: "Zerto DR", exp: ["walmart", "cvs", "amex"] },
      { name: "SRM", exp: ["walmart", "cvs", "amex"] },
      { name: "iDRAC / iLO", exp: ["walmart", "cvs", "amex"] },
      { name: "IPMI / Redfish", exp: ["walmart", "cvs"] },
      { name: "Cisco UCS", exp: ["amex"] },
      { name: "Active Directory / Hybrid Identity", exp: ["amex"] },
      { name: "Citrix VDI", exp: ["amex"] }
    ]
  },
  {
    title: "Networking, Storage, and Data Systems",
    skills: [
      { name: "TCP/IP", exp: ["walmart", "cvs", "amex"] },
      { name: "VLANs", exp: ["walmart", "cvs", "amex"] },
      { name: "DNS and DHCP", exp: ["walmart", "cvs", "amex"] },
      { name: "Firewall Rules and Segmentation", exp: ["walmart", "cvs", "amex"] },
      { name: "SAN / NAS / FC / iSCSI", exp: ["walmart", "cvs", "amex"] },
      { name: "Kafka", exp: ["walmart", "cvs"] },
      { name: "Spark", exp: ["walmart", "cvs"] },
      { name: "Airflow", exp: ["walmart", "cvs"] },
      { name: "Snowflake", exp: ["walmart", "cvs"] },
      { name: "Kinesis", exp: ["walmart"] },
      { name: "Redshift", exp: ["walmart"] },
      { name: "Real-Time Streaming Pipelines", exp: ["walmart", "cvs"] }
    ]
  },
  {
    title: "AI and MLOps Infrastructure",
    skills: [
      { name: "TensorFlow", exp: ["walmart"] },
      { name: "PyTorch", exp: ["walmart"] },
      { name: "Scikit-learn", exp: ["walmart"] },
      { name: "Hugging Face", exp: ["walmart"] },
      { name: "LangChain", exp: ["walmart"] },
      { name: "MLflow", exp: ["walmart", "cvs"] },
      { name: "Kubeflow", exp: ["walmart", "cvs"] },
      { name: "SageMaker", exp: ["walmart", "cvs"] },
      { name: "Feature Stores", exp: ["walmart", "cvs"] },
      { name: "Model Registry", exp: ["walmart", "cvs"] },
      { name: "Model Monitoring and Drift Detection", exp: ["walmart", "cvs"] },
      { name: "GPU Compute Cluster Operations", exp: ["walmart", "cvs"] }
    ]
  },
  {
    title: "Security, Compliance, and Delivery",
    skills: [
      { name: "SOC 2", exp: ["walmart", "amex"] },
      { name: "HIPAA", exp: ["walmart", "cvs"] },
      { name: "PCI-DSS", exp: ["walmart", "cvs", "amex"] },
      { name: "SOX", exp: ["walmart", "cvs", "amex"] },
      { name: "RBAC", exp: ["walmart", "cvs", "amex"] },
      { name: "Secrets Management / Vault", exp: ["walmart", "amex"] },
      { name: "Agile and Scrum", exp: ["walmart", "cvs", "amex"] },
      { name: "ITIL Processes", exp: ["walmart", "cvs", "amex"] },
      { name: "Design Reviews and Mentoring", exp: ["walmart", "cvs", "amex"] },
      { name: "Cross-Functional Technical Leadership", exp: ["walmart", "cvs", "amex"] }
    ]
  }
];

const impactData = [
  { value: "99.99%", label: "Platform uptime in production environments" },
  { value: "50% ↓", label: "MTTD reduction from observability improvements" },
  { value: "40% ↓", label: "MTTR reduction via diagnostics + automation" },
  { value: "80% ↓", label: "Manual operations reduced with automation" },
  { value: "200+", label: "Microservices/platform workloads supported" },
  { value: "1,200+", label: "Server hosts managed in enterprise fleets" },
  { value: "50M+", label: "Daily events processed in streaming pipelines" },
  { value: "$500K+", label: "Annual cloud savings from cost optimization" }
];

const state = {
  activeExperience: null,
  search: ""
};

const experienceGrid = document.getElementById("experience-grid");
const skillsGrid = document.getElementById("skills-grid");
const impactGrid = document.getElementById("impact-grid");
const skillSearch = document.getElementById("skill-search");
const clearFilters = document.getElementById("clear-filters");
const skillsSummary = document.getElementById("skills-summary");
const totalSkills = document.getElementById("total-skills");
const totalDomains = document.getElementById("total-domains");

function flattenSkills() {
  return skillCategories.flatMap((category) => category.skills.map((s) => ({ ...s, category: category.title })));
}

function matchesFilters(skill) {
  const experienceMatch =
    !state.activeExperience || skill.exp.includes(state.activeExperience);
  const query = state.search.trim().toLowerCase();
  const textMatch =
    !query ||
    skill.name.toLowerCase().includes(query) ||
    skill.category.toLowerCase().includes(query);
  return experienceMatch && textMatch;
}

function renderExperience() {
  experienceGrid.innerHTML = "";
  experienceData.forEach((exp) => {
    const card = document.createElement("article");
    card.className = "experience-card";
    if (state.activeExperience === exp.id) card.classList.add("active");
    card.innerHTML = `
      <h3>${exp.company}</h3>
      <p class="experience-meta">${exp.role} | ${exp.period}</p>
      <ul class="experience-highlights">
        ${exp.highlights.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    `;
    card.addEventListener("click", () => {
      state.activeExperience = state.activeExperience === exp.id ? null : exp.id;
      renderAll();
    });
    experienceGrid.appendChild(card);
  });
}

function renderSkills() {
  skillsGrid.innerHTML = "";
  let matchedCount = 0;

  skillCategories.forEach((category) => {
    const visibleSkills = category.skills.filter(matchesFilters);
    if (visibleSkills.length === 0) return;
    matchedCount += visibleSkills.length;

    const card = document.createElement("article");
    card.className = "skill-category";
    card.innerHTML = `
      <h3>${category.title}</h3>
      <div class="skills-chip-wrap">
        ${visibleSkills
          .map((skill) => {
            const badges = skill.exp
              .map((id) => experienceData.find((e) => e.id === id)?.company || id)
              .join(" / ");
            return `<span class="chip">${skill.name} <strong>${badges}</strong></span>`;
          })
          .join("")}
      </div>
    `;
    skillsGrid.appendChild(card);
  });

  const expLabel =
    state.activeExperience
      ? experienceData.find((e) => e.id === state.activeExperience)?.company
      : "all experiences";
  const searchLabel = state.search ? ` + search "${state.search}"` : "";
  skillsSummary.textContent = `Showing ${matchedCount} skills for ${expLabel}${searchLabel}.`;
}

function renderImpact() {
  impactGrid.innerHTML = "";
  impactData.forEach((item) => {
    const card = document.createElement("article");
    card.className = "impact-card";
    card.innerHTML = `<p class="impact-value">${item.value}</p><p class="impact-label">${item.label}</p>`;
    impactGrid.appendChild(card);
  });
}

function renderStats() {
  const uniqueSkills = new Set(flattenSkills().map((s) => s.name));
  totalSkills.textContent = String(uniqueSkills.size);
  totalDomains.textContent = String(skillCategories.length);
}

function renderAll() {
  renderExperience();
  renderSkills();
  renderImpact();
  renderStats();
}

skillSearch.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderSkills();
});

clearFilters.addEventListener("click", () => {
  state.activeExperience = null;
  state.search = "";
  skillSearch.value = "";
  renderAll();
});

renderAll();
