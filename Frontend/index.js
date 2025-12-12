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

    // close on backdrop click or Escape
    document.getElementById('modalBackdrop').addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });