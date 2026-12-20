document.getElementById('feedbackForm').onsubmit = (e) => {
  e.preventDefault();
  document.getElementById('formSuccess').style.display = 'block';
  document.getElementById('feedbackForm').reset();
  setTimeout(() => { document.getElementById('formSuccess').style.display = 'none'; }, 5000);
};
document.getElementById('year').textContent = new Date().getFullYear();
