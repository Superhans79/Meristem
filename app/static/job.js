const params = new URLSearchParams(window.location.search)
const jobId = params.get("id")

async function loadJob() {

  const res = await fetch(`/api/jobs/${jobId}`)
  const job = await res.json()

  document.getElementById("jobTitle").innerText = job.job_name
  document.getElementById("jobId").innerText = job.job_id
  document.getElementById("jobStatus").innerText = job.status

  document.getElementById("customerName").innerText =
    `${job.customers.first_name} ${job.customers.last_name}`

  document.getElementById("customerEmail").innerText =
    job.customers.email ?? ""

  document.getElementById("jobDescription").innerText =
    job.description ?? "No description provided"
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

  document.getElementById("noteText").value = ""
  document.getElementById("noteImage").value = ""

  loadNotes()
}

async function loadNotes() {

  const res = await fetch(`/api/jobs/${jobId}/notes`)
  const notes = await res.json()

  console.log(notes)

  const container = document.getElementById("notesList")

  container.innerHTML = notes.map(n => `
    <div class="note">
      <p>${n.note_text}</p>
      ${n.image_url ? `<img src="${n.image_url}" width="200">` : ""}
    </div>
  `).join("")
}

loadJob()
loadNotes()

