// Fetching all data here 

const url = "http://localhost:8000";
const getStatus = async () => {
  const res = await fetch(`${url}/policies/statusofpolicies`);
  const data = await res.json();

  const activatedPolicies =document.querySelector("#activatedPolicies");
  activatedPolicies.innerText = data.result.activeCount;

  const cancelledPolicies =document.querySelector("#cancelledPolicies");
  cancelledPolicies.innerText = data.result.cancelledCount;

  const expiredPolicies =document.querySelector("#expiredPolicies");
  expiredPolicies.innerText = data.result.expiredCount;

  const expiringPolicies =document.querySelector("#expiring");
  expiringPolicies.innerText = data.result.expiringCount === undefined ? data.result.expiringCount : 0;
  
  console.log("Status of Policies :", data.result);
};

getStatus();

const getPatients = async () =>{
  const res = await fetch(`${url}/patients`);
  const data = await res.json();
  console.log(data);
}

getPatients();

const getPatientById = async () =>{
  const res = await fetch(`${url}/patients/${1}`);
  const data = await res.json();
  console.log(data.data);
}

getPatientById();

const getPoliciesByPatient = async () =>{
  const res = await fetch(`${url}/policies/${1}`)
  const data = await res.json();
  console.log(data.data);
}

getPoliciesByPatient();



























































   function openModal() {
      document.getElementById('modalBackdrop').classList.add('active');
      document.getElementById('patientModal').classList.add('active');
      // optionally focus first input
      const firstInput = document.querySelector('#patientModal input');
      if (firstInput) firstInput.focus();
    }

    function closeModal() {
      document.getElementById('modalBackdrop').classList.remove('active');
      document.getElementById('patientModal').classList.remove('active');
    }

    document.getElementById('modalBackdrop').addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });