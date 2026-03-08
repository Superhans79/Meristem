// =======================
// LOAD FUNCTIONS
// =======================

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

window.loadJobs = async function() {
  const res = await fetch("/api/jobs");
  const data = await res.json();
  renderJobs(data);
}

async function loadFollowUps() {
  const res = await fetch("/api/customers/follow-ups");
  const data = await res.json();
  renderFollowUps(data);
}

window.openJobModal = async function() {

  await loadCustomerDropdown();

  document.getElementById("jobModal").style.display = "flex";

}

window.closeJobModal = function() {

  document.getElementById("jobModal").style.display = "none";

}

window.openCustomerModal = function() {

  document.getElementById("customerModal").style.display = "flex";

}

window.closeCustomerModal = function() {

  document.getElementById("customerModal").style.display = "none";

}

window.openEnquiryModal = async function() {

  document.getElementById("enquiryModal").style.display = "flex"

  const res = await fetch("/api/customers")
  const customers = await res.json()

  const select = document.getElementById("existing_customer")

  select.innerHTML = '<option value="">-- New Customer --</option>'

  customers.forEach(c => {

    const option = document.createElement("option")

    option.value = c.id
    option.textContent = c.first_name + " " + c.last_name

    select.appendChild(option)

  })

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

function renderJobs(jobs) {
  const table = document.getElementById("resultsTable");

  table.innerHTML = `
    <tr>
      <th>ID</th>
      <th>Customer</th>
      <th>Job</th>
      <th>Status</th>
    </tr>
  `;

  jobs.forEach(j => {
    const row = document.createElement("tr");

    row.innerHTML = `
<td><a href="/static/job.html?id=${j.job_id}">${j.job_id ?? ""}</a></td>
<td>${j.customers?.first_name ?? ""} ${j.customers?.last_name ?? ""}</td>
      <td>${j.job_name ?? ""}</td>
      <td>${j.status ?? ""}</td>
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
// load customer drop down
// =======================

async function loadCustomerDropdown() {

  const res = await fetch("/api/customers");
  const customers = await res.json();

  const select = document.getElementById("job_customer_id");

  select.innerHTML = "";

  customers.forEach(c => {

    const option = document.createElement("option");

    option.value = c.customer_id;
    option.textContent = `${c.first_name} ${c.last_name}`;

    select.appendChild(option);

  });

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

// =======================
// Job Form Details
// =======================

document.addEventListener("DOMContentLoaded", function() {

  const form = document.getElementById("jobForm");

  if (!form) return;

  form.addEventListener("submit", async function(e) {

    e.preventDefault();

    const job = {

      customer_id: document.getElementById("job_customer_id").value,
      job_name: document.getElementById("job_name").value,
      description: document.getElementById("job_description").value,
      status: document.getElementById("job_status").value

    };

    await fetch("/api/jobs", {

      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(job)

    });

    closeJobModal();
    loadJobs();

  });

});

// =======================
// Add Customer Form Details
// =======================
document.addEventListener("DOMContentLoaded", function() {

  const form = document.getElementById("customerForm");

  if (!form) return;

  form.addEventListener("submit", async function(e) {

    e.preventDefault();

    const customer = {

      first_name: document.getElementById("customer_first_name").value,
      last_name: document.getElementById("customer_last_name").value,
      email: document.getElementById("customer_email").value,
      has_account: document.getElementById("customer_has_account").value === "true"

    };

    await fetch("/api/customers", {

      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(customer)

    });

    closeCustomerModal();
    loadCustomers();

  });

});

// =======================
// Add Enquiry Form Details
// =======================
document.getElementById("enquiryForm").addEventListener("submit", async function(e){

  e.preventDefault()

  const payload = {

    customer_id: document.getElementById("existing_customer").value,

    first_name: document.getElementById("first_name").value,
    last_name: document.getElementById("last_name").value,
    email: document.getElementById("email").value,

    job_name: document.getElementById("job_name").value,
    status: document.getElementById("job_status").value

  }

  await fetch("/api/enquiry",{
    method:"POST",
    headers:{ "Content-Type":"application/json"},
    body:JSON.stringify(payload)
  })

  closeEnquiryModal()

  loadJobs()

})

// =======================
// NOtes Section
// =======================
async function loadNotes() {

  const res = await fetch(`/api/jobs/${jobId}/notes`)
  const notes = await res.json()

  const container = document.getElementById("notesList")

container.innerHTML = notes.map(n => `
  <div class="card">
    <small>${new Date(n.created_at).toLocaleString()}</small>
    <p>${n.note_text}</p>
    ${n.image_url ? `<img src="${n.image_url}" width="250">` : ""}
  </div>
`).join("")
}

async function addNote() {

  const text = document.getElementById("noteInput").value

  await fetch(`/api/jobs/${jobId}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ note_text: text })
  })

  document.getElementById("noteInput").value = ""

  loadNotes()
}

async function addNote() {

  const text = document.getElementById("noteText").value
  const file = document.getElementById("noteImage").files[0]

  const formData = new FormData()

  formData.append("note_text", text)

  if (file) {
    formData.append("file", file)
  }

  await fetch(`/api/jobs/${jobId}/notes`, {
    method: "POST",
    body: formData
  })

  loadNotes()
}

loadNotes()