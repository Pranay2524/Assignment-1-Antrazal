// Fetching all data here 

const url = "http://localhost:8000";
const getStatus = async () => {
  const res = await fetch(`${url}/policies/statusofpolicies`);
  const data = await res.json();

  const activatedPolicies =document.querySelector("#activatedPolicies");
  activatedPolicies.innerHTML = '';
  activatedPolicies.innerHTML = `
  <div class="metric-label">Active Policies</div>
        <div class="metric-number">${data.result.activeCount}<span style="color:#27b35f;font-size:14px;margin-left:6px;">▲</span></div>
  `;

  const cancelledPolicies =document.querySelector("#cancelledPolicies");
  cancelledPolicies.innerHTML = '';
  cancelledPolicies.innerHTML = `
  <div class="metric-label">Cancelled Policies</div>
        <div class="metric-number">${data.result.cancelledCount}<span style="color:#e05b5b;font-size:14px;margin-left:6px;">▼</span></div>
  `;

  const expiredPolicies =document.querySelector("#expiredPolicies");
  expiredPolicies.innerHTML = '';
  expiredPolicies.innerHTML = `
  <div class="metric-label">Expired Policies</div>
        <div class="metric-number">${data.result.expiredCount}<span style="color:#e05b5b;font-size:14px;margin-left:6px;">▼</span></div>
  `;

  const expiringPolicies =document.querySelector("#expiring");
  expiringPolicies.innerHTML = '';
  expiringPolicies.innerHTML = `
  <div class="metric-label">Policies Expiring in 30 Days</div>
        <div class="metric-number">${  data.result.expiringCount === undefined ? data.result.expiringCount : 0}<span style="color:#e05b5b;font-size:14px;margin-left:6px;">▼</span></div>
  `;
  console.log("Status of Policies :", data.result);
};

getStatus();

const handlePatientClick = (patientId) =>{
  getPatientById(patientId);
  getPoliciesByPatient(patientId);
}

const getPatients = async () =>{
  const res = await fetch(`${url}/patients`);
  const data = await res.json();
  const patients = data.data;
  const container = document.querySelector("#card-container");
  container.innerHTML = '';
  patients.forEach((patient)=>{
      container.innerHTML +=  `
      <div class="list-item" onclick="handlePatientClick('${patient.id}')"
           id='${patient.id}'
           data-name="${patient.name}"
           data-phone="${patient.phone}"
           data-email="${patient.email ?? ''}"
      >
          <div>${patient.name}</div>
          <div>${patient.phone}</div>
          <div>${patient.city}</div>
          <div style="text-align:center">${patient.activePolicies}</div>
        </div>
      `
  });
  console.log(data);
}

getPatients();

const getPatientById = async (patientId) =>{
  const res = await fetch(`${url}/patients/${patientId}`);
  const data = await res.json();
  const patient = document.querySelector("#profile");
  patient.innerHTML = `
        <div class="avatar"id="dp">
          <img src=${data.data.gender === 'MALE' ? "https://media.istockphoto.com/id/1465504312/vector/young-smiling-man-avatar-man-with-brown-beard-mustache-and-hair-wearing-yellow-sweater-or.jpg?s=612x612&w=0&k=20&c=9AyNmOwjadmLC1PKpANKEXj56e1KxHj9h9hGknd-Rb0=" : "https://thumbs.dreamstime.com/b/generated-image-372601986.jpg"} alt="avatar" style="width:84px;height:84px;object-fit:cover;border-radius:50%;" />
        </div>
        <div class="profile-info"  id="patientCard">
          <div class="name" >${data.data.name}</div>
          <div class="meta" id= ><strong>Age :</strong> ${data.data.age}&nbsp; • &nbsp; <strong>City :</strong>  ${data.data.city}</div>
          <div class="meta"><strong>Phone :</strong> +91 ${data.data.phone}</div>
          <div class="meta"><strong>Email :</strong> ${data.data.email}</div>
        </div>
  `
  console.log(data.data);
}

getPatientById();

const getPoliciesByPatient = async (patientId) =>{
  if(patientId === null || patientId === undefined){
    patientId = 1;
  }
  const res = await fetch(`${url}/policies/${patientId}`)
  const data = await res.json();
  const policies = data.data;
  const table = document.getElementById("policies");
  table.innerHTML = '';
  policies.forEach((policy) =>{
    const start_date = new Date(policy.start_date).toLocaleDateString();
    const end_date = new Date(policy.end_date).toLocaleDateString();
   table.innerHTML += `
  <tr>
    <td>${policy.policy_number}</td>
    <td>${policy.plan_name}</td>
    <td>$${policy.sum_insured}</td>
    <td>${start_date}</td>
    <td>${end_date}</td>

    ${
      policy.status === 'cancelled'
        ? `
          <td>
            <span class="status">
              <span class="${policy.status === 'active' ? 'dot-green' : 'dot-red'}"></span>
              ${policy.status}
            </span>
          </td>
          <td>
            <button class="action-btn-disabled">
              Cancel
            </button>
            <button class="action-btn-disabled">
              Renew
            </button>
          </td>
        `
        : `
          <td>
            <span class="status">
              <span class="${policy.status === 'active' ? 'dot-green' : 'dot-red'}"></span>
              ${policy.status}
            </span>
          </td>
          <td>
            <button class="action-btn"
              onclick="cancelPolicy('${policy.policy_number}', '${policy.patient_id}')">
              Cancel
            </button>
            <button class="action-btn"
              onclick="renewPolicy('${policy.policy_number}', '${policy.patient_id}')">
              Renew
            </button>
          </td>
        `
    }
  </tr>
`;

  })
}

getPoliciesByPatient();

const cancelPolicy = async (policyId, patientId) =>{
  const res = await fetch(`${url}/policies/${policyId}/cancel`,{
    method : "PUT",
    headers:{
        "Content-Type": "application/json"
    }
  })
  const data = await res.json();
  if(data.success === true){
    getPoliciesByPatient(patientId);
    getStatus();
    getPatients();
  }
  console.log(data);
}
cancelPolicy();

const renewPolicy = async (policyId,patientId) =>{
  const res = await fetch(`${url}/policies/${policyId}/renew`, {
    method: "PUT",
    headers: {
         "Content-Type": "application/json"
    }
  });
  const data = await res.json();
  if (data.success === true) {
    getPoliciesByPatient(patientId);
    getStatus();
    getPatients();
  }
  console.log(data);

}

const createPatient = async () => {
  const patientData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    age: document.getElementById("age").value,
    city: document.getElementById("city").value,
    gender: document.getElementById("gender").value
  };

  try {
    const res = await fetch(`${url}/patients/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(patientData)
    });

    const data = await res.json();

    if (data.success === true) {
      console.log("Patient ID:", data.patient);
      getPatients();
      return data.patient; 
    } else {
      alert(data.message);
      return null;
    }

  } catch (err) {
    console.error(err);
    alert("Server error");
    return null;
  }
};

const searchBar = document.getElementById("searchBar");

searchBar.addEventListener("input", () => {
  const searchValue = searchBar.value.toLowerCase().trim();

  const patientCards = document.querySelectorAll(
    "#card-container .list-item"
  );

  patientCards.forEach(card => {
    const name = card.dataset.name.toLowerCase();
    const phone = card.dataset.phone.toLowerCase();
    const email = card.dataset.email.toLowerCase();

    const isMatch =
      name.includes(searchValue) ||
      phone.includes(searchValue) ||
      email.includes(searchValue);

    card.style.display = isMatch ? "grid" : "none";
  });
});






















































let currentStep = 1;
let patientId = null;

function openModal(){
  document.getElementById("patientModal").classList.add("active");
  document.getElementById("backdrop").classList.add("active");
}

function closeModal(){
  document.getElementById("patientModal").classList.remove("active");
  document.getElementById("backdrop").classList.remove("active");
}

function showStep(step){
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  document.querySelector(`.step-${step}`).classList.add('active');

  document.getElementById("stepText").innerText = `Step ${step} of 3`;

  document.querySelector('.btn-back').style.display = step === 1 ? 'none' : 'inline-block';
  document.querySelector('.btn-next').style.display = step === 3 ? 'none' : 'inline-block';
  document.querySelector('.btn-submit').style.display = step === 3 ? 'inline-block' : 'none';

  updateProgress(step);
}


/* ======================
   STEP NAVIGATION
====================== */

async function nextStep() {
  // STEP 1 → SAVE PATIENT
  if (currentStep === 1) {
    const id = await createPatient();
    if (!id) return; // stop if API failed
    patientId = id;
  }

  if (currentStep < 3) {
    currentStep++;
    showStep(currentStep);
  }
}

function prevStep() {
  if (currentStep > 1) {
    currentStep--;
    showStep(currentStep);
  }
}

/* ======================
   PROGRESS BAR
====================== */

function updateProgress(step) {
  const circles = document.querySelectorAll('.circle');
  const lines = document.querySelectorAll('.line');

  circles.forEach((c, i) => {
    c.classList.toggle('active', i < step);
  });

  lines.forEach((l, i) => {
    l.classList.toggle('active', i < step - 1);
  });
}

/* ======================
   POLICY UI
====================== */

function addPolicy() {
  const div = document.createElement('div');
  div.className = 'policy-card';

  div.innerHTML = `
    <div class="row">
      <div class="field">
        <label>Policy Number</label>
        <input type="text" class="policy_number" required>
      </div>
    </div>

    <div class="row">
      <div class="field">
        <label>Plan Name</label>
        <input type="text" class="plan_name" required>
      </div>
    </div>

    <div class="row">
      <div class="field">
        <label>Sum Insured</label>
        <input type="number" class="sum_insured" required>
      </div>
    </div>

    <div class="row">
      <div class="field">
        <label>Start Date</label>
        <input type="date" class="start_date" required>
      </div>
      <div class="field">
        <label>End Date</label>
        <input type="date" class="end_date" required>
      </div>
    </div>
  `;

  document.getElementById("policyContainer").appendChild(div);
}

/* ======================
   COLLECT POLICIES
====================== */

function collectPolicies() {
  const policies = [];

  document.querySelectorAll('.policy-card').forEach(card => {
    policies.push({
      patient_id: patientId,
      policy_number: card.querySelector('.policy_number').value,
      plan_name: card.querySelector('.plan_name').value,
      sum_insured: card.querySelector('.sum_insured').value,
      start_date: card.querySelector('.start_date').value,
      end_date: card.querySelector('.end_date').value,
      status: 'active'
    });
  });

  return policies;
}

/* ======================
   SUBMIT POLICIES
====================== */

async function submitForm() {
  const policies = collectPolicies();

  try {
    const res = await fetch(`${url}/policies/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ policies })
    });

    const data = await res.json();

    if (data.success) {
      alert("Patient & Policies added successfully!");
      closeModal();
    } else {
      alert("Failed to save policies");
    }

  } catch (err) {
    console.error(err);
    alert("Server error");
  }
}

/* ======================
   INIT
====================== */

showStep(currentStep);
