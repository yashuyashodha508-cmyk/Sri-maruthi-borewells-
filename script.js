// Interactivity: year isn't used because we hardcoded, mobile nav, simple form handler
document.querySelector('.nav-toggle')?.addEventListener('click', () => {
  document.querySelector('.nav-links')?.classList.toggle('show');
});

function submitForm(e){
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form.name.value,
    phone: form.phone.value,
    message: form.message.value
  };
  alert('Thanks! Message captured in your browser console. (This form is static.)');
  console.log('Form submission (static):', data);
  form.reset();
  return false;
}

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      const target = document.querySelector(href);
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); document.querySelector('.nav-links')?.classList.remove('show'); }
    }
  });
});
