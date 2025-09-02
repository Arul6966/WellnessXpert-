document.getElementById('prediction-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const age = parseFloat(formData.get('age'));
  const gender = formData.get('gender');
  const height = parseFloat(formData.get('height')) / 100; // meters
  const weight = parseFloat(formData.get('weight'));
  const exercise = parseFloat(formData.get('exercise'));
  const smoking = formData.get('smoking');

  // Simple calculations (simulated AI)
  const bmi = weight / (height * height);
  const obesityRisk = bmi > 30 ? 90 : bmi > 25 ? 60 : 20;
  const heartRisk = (age > 50 ? 50 : 20) +
                    (smoking === 'daily' ? 30 : smoking === 'occasional' ? 15 : 0) +
                    (exercise < 3 ? 20 : 0);
  const diabetesRisk = bmi > 29 ? 80 : (age > 45 ? 40 : 10) + (exercise < 2 ? 30 : 0);
  const asthmaRisk = (age < 40 ? 30 : 10) + (smoking !== 'no' ? 30 : 0) + (exercise < 4 ? 20 : 0);

  // Show loading
  const loading = document.getElementById('loading');
  loading.classList.remove('hidden');

  setTimeout(() => {
    loading.classList.add('hidden');
    const results = document.getElementById('results-section');
    results.classList.remove('hidden');
    document.getElementById('form-section').classList.add('hidden');

    setTimeout(() => {
      [['obesity', obesityRisk], ['heart', heartRisk], ['diabetes', diabetesRisk], ['asthma', asthmaRisk]]
        .forEach(([id, risk], index) => {
          const bar = document.querySelector(`#${id} .progress-bar`);
          setTimeout(() => {
            bar.style.setProperty('--risk-width', `${risk}%`);
            bar.style.width = 'var(--risk-width)';
            bar.style.transition = 'width 2s ease-out, box-shadow 0.5s';
            bar.style.boxShadow = '0 0 10px rgba(0,255,0,0.5)';
            const text = bar.nextElementSibling;
            text.textContent = risk > 70 ? 'High' : risk > 40 ? 'Medium' : 'Low';
            text.style.color = risk > 70 ? 'red' : risk > 40 ? 'orange' : 'green';
            text.style.fontWeight = 'bold';
            text.style.animation = 'bounceIn 0.5s';
            setTimeout(() => {
              bar.style.boxShadow = '';
              text.style.color = '';
              text.style.fontWeight = '';
            }, 2000);
          }, index * 500);
        });
    }, 500);
  }, 2000);
});
