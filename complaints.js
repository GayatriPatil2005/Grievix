const STORAGE_KEY = "grievix.complaints";

export function listComplaints() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return seed();
  try {
    return JSON.parse(raw);
  } catch {
    return seed();
  }
}

export function getComplaint(id) {
  return listComplaints().find((c) => c.id === id) ?? null;
}

export function createComplaint(input) {
  const next = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "Submitted"
  };
  const all = listComplaints();
  const updated = [next, ...all];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return next;
}

export function updateComplaintStatus(id, status, remarks) {
  const all = listComplaints();
  const updated = all.map((c) =>
    c.id === id ? { ...c, status, remarks } : c
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function listComplaintsForStudent(email) {
  return listComplaints().filter((c) => c.createdBy === email);
}

export function listComplaintsForFaculty() {
  return listComplaints();
}

function seed() {
  const seeded = [
    {
      id: "cmp_1001",
      title: "Broken projector in Seminar Hall",
      description:
        "Projector flickers and shuts down after 10 minutes. Please fix before next week.",
      category: "Infrastructure",
      priority: "Medium",
      isAnonymous: false,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
      status: "In Review",
      remarks: "Assigned to maintenance team.",
      createdBy: "faculty@yourcollege.edu"
    },
    {
      id: "cmp_1002",
      title: "Hostel water supply issue",
      description:
        "Water supply is irregular in Block B, especially mornings.",
      category: "Hostel",
      priority: "High",
      isAnonymous: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
      status: "Submitted",
      createdBy: null
    }
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

