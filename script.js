// Small interactions: dark mode toggle and simple cart counter
(function(){
  const darkToggle = document.getElementById('darkToggle');
  const cartBtn = document.getElementById('cartBtn');
  const cartCount = document.getElementById('cartCount');
  const addButtons = document.querySelectorAll('.add-to-cart');

  // Initialize theme from localStorage or OS preference
  const stored = localStorage.getItem('allef_theme');
  if(stored === 'dark' || (!stored && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.setAttribute('data-theme','dark');
  }

  darkToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    if(current === 'dark') {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('allef_theme','light');
      darkToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
      document.documentElement.setAttribute('data-theme','dark');
      localStorage.setItem('allef_theme','dark');
      darkToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
  });

  // Cart simple increment
  let count = Number(localStorage.getItem('allef_cart') || 0);
  cartCount.textContent = count;
  cartBtn.addEventListener('click', () => alert('Carrinho: '+count+' item(s)'));

  addButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      count++;
      cartCount.textContent = count;
      localStorage.setItem('allef_cart', String(count));
      // small visual feedback
      btn.textContent = 'Adicionado ✓';
      btn.disabled = true;
      setTimeout(()=>{ btn.textContent = 'Adicionar ao Carrinho'; btn.disabled = false; }, 1200);
    });
  });

  // Simple search interaction (for demo)
  const searchInput = document.getElementById('searchInput');
  if(searchInput){
    searchInput.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter'){
        e.preventDefault();
        alert('Busca: ' + searchInput.value);
      }
    });
  }
})();