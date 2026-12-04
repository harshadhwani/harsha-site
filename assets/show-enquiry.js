const enquiryForm = document.getElementById('show-enquiry-form');
enquiryForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const answers = Array.from(enquiryForm.elements)
    .filter(field => field.name)
    .map(field => field.name + ': ' + (field.value.trim() || 'Not provided'));
  const letter = document.getElementById('enquiry-letter');
  const message = [
    ...Array.from(letter.querySelectorAll('p'), paragraph => paragraph.textContent),
    answers.join('\n'),
    'Regards,\nRaghurama\nPS to ShreeHarsha sir\n@ HarshaDhwani'
  ].join('\n\n');
  window.location.assign('https://wa.me/917676313038?text=' + encodeURIComponent(message));
});
