// Small form enhancements: friendly validation messages and range output
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('fullForm');
  if(!form) return;

  const range = document.getElementById('range');
  const rangeOut = document.getElementById('rangeOut');
  if(range && rangeOut){
    range.addEventListener('input', () => { rangeOut.textContent = range.value; });
  }
  const progress = document.getElementById('submitProgress');
  const submitBtn = document.getElementById('submitBtn');

  form.addEventListener('submit', function(e){
    // simple client-side validation and friendly messages
    if(!form.checkValidity()){
      e.preventDefault();
      const firstInvalid = form.querySelector(':invalid');
      if(firstInvalid){
        firstInvalid.focus();
        const name = firstInvalid.getAttribute('name') || firstInvalid.id || 'field';
        alert('Please complete the "' + name + '" field correctly.');
      }
      return;
    }

    // Prevent actual submit — simulate progress then success
    e.preventDefault();
    if(submitBtn) submitBtn.disabled = true;
    if(progress){
      progress.value = 0;
      let v = 0;
      const t = setInterval(() => {
        v += Math.floor(Math.random() * 12) + 6; // incremental steps
        if(v >= 100) v = 100;
        progress.value = v;
        if(v >= 100){
          clearInterval(t);
          setTimeout(() => {
            alert('Thanks! Your form was submitted (demo).');
            form.reset();
            if(rangeOut) rangeOut.textContent = '5';
            progress.value = 0;
            if(submitBtn) submitBtn.disabled = false;
          }, 300);
        }
      }, 200);
    } else {
      alert('Thanks! Your form was submitted (demo).');
      form.reset();
      if(rangeOut) rangeOut.textContent = '5';
      if(submitBtn) submitBtn.disabled = false;
    }
  });
});