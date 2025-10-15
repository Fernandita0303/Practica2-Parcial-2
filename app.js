// Toggle de tema claro/oscuro y sello de última actualización
(function(){
  const btn = document.getElementById('btnTema');
  const root = document.documentElement;

  function setTema(light){
    root.classList.toggle('light', !!light);
    localStorage.setItem('tema', light ? 'light' : 'dark');
    btn.textContent = light ? 'Cambiar a oscuro' : 'Cambiar a claro';
  }

  btn.addEventListener('click', ()=> setTema(!root.classList.contains('light')));
  setTema(localStorage.getItem('tema') === 'light');

  const lbl = document.getElementById('actualizado');
  if(lbl){
    const f = new Date();
    lbl.textContent = `Última actualización: ${f.toLocaleString()}`;
  }
})();
