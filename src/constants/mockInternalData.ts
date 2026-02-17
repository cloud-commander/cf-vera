export const HR_EMPLOYEES = [
  {
    id: "VFG-001",
    name: "Alexander Sterling",
    role: "MD, Wealth Management",
    department: "Executive",
    status: "Active",
  },
  {
    id: "VFG-042",
    name: "Sarah Chen",
    role: "VP, Engineering (Vera)",
    department: "Technology",
    status: "Active",
  },
  {
    id: "AP-901",
    name: "Marcus Thorne",
    role: "Lead Dev, Aura Pay",
    department: "Integration (Aura)",
    status: "Onboarding",
  },
  {
    id: "AP-905",
    name: "Elena Rossi",
    role: "Product Head, Aura Pay",
    department: "Integration (Aura)",
    status: "Onboarding",
  },
];

export const MIGRATION_STATUS = {
  overall: 68,
  phases: [
    { name: "Identity Bridge", status: "Completed", date: "2026-02-01" },
    { name: "Ledger Sync", status: "In Progress", date: "2026-02-15" },
    {
      name: "Customer Data Migration",
      status: "Scheduled",
      date: "2026-03-01",
    },
  ],
};

export const API_METRICS = {
  health: "99.98%",
  latency: "42ms",
  requests: "1.2M / 24h",
  errors: "0.001%",
};
