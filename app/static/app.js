// =======================
// LOAD FUNCTIONS
// =======================

async function loadCustomersNoJobs() {
  const res = await fetch("/api/customers/no-jobs");
  const data = await res.json();
  renderCustomers(data);
}


async function loadCustomers() {
  const res = await fetch("/api/customers");
  const data = await res.json();
  renderCustomers(data);
}


async function loadFollowUps() {
  const res = await fetch("/api/customers/follow-ups");
  const data = await res.json();
  renderFollowUps(data);
}

// =======================
// RENDER TABLES
// =======================

function renderCustomers(customers) {
  const table = document.getElementById("resultsTable");

  table.innerHTML = `
    <tr>
      <th>ID</th>
      <th>Email</th>
      <th>Name</th>
      <th>Has Account</th>
    </tr>
  `;

  customers.forEach(c => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${c.customer_id}</td>
      <td>${c.email ?? ""}</td>
      <td>${(c.first_name ?? "") + " " + (c.last_name ?? "")}</td>
      <td>${c.has_account ?? ""}</td>
    `;

    table.appendChild(row);
  });
}

function renderFollowUps(followUps) {
  const table = document.getElementById("resultsTable");

  table.innerHTML = `
    <tr>
      <th>Customer</th>
      <th>Job</th>
      <th>Type</th>
      <th>Due Date</th>
      <th>Notes</th>
      <th>Action</th>
    </tr>
  `;

  followUps.forEach(f => {
    const row = document.createElement("tr");

    row.innerHTML = `
<td>${f.customers?.first_name ?? ""} ${f.customers?.last_name ?? ""}</td>
      <td>${f.job_id ?? ""}</td>
<td>${getBadge(f.follow_up_type)}</td>
      <td>${f.due_date ? new Date(f.due_date).toLocaleDateString() : ""}</td>
      <td>${f.notes ?? ""}</td>
      <td>
        <button onclick="completeFollowUp(${f.follow_up_id})">
          Mark Done
        </button>
      </td>
    `;

    table.appendChild(row);
  });
}

// ddd

function getBadge(type) {
  if (!type) return "";

  const lower = type.toLowerCase();

  if (lower === "call") {
    return `<span class="badge badge-call">Call</span>`;
  }
  if (lower === "email") {
    return `<span class="badge badge-email">Email</span>`;
  }
  return `<span class="badge badge-other">${type}</span>`;
}


// =======================
// ACTIONS
// =======================

async function completeFollowUp(followUpId) {
  await fetch(`/api/follow-ups/${followUpId}/complete`, {
    method: "POST"
  });

  // Reload follow-ups after update
  loadFollowUps();
}
