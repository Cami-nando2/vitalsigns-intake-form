const form = document.querySelector('form');

form.addEventListener('submit', async (event) => {
  event.preventDefault(); //evita que se recargue la página

  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());

  const response = await fetch('/api/register-patient', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  const result = await response.json();
  alert(result.message);
});