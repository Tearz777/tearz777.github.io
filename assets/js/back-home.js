/* Dipakai halaman lama (v1): tautan bertanda data-home kembali ke peran yang terakhir dipilih. */
(function(){
  var role='';
  try{role=localStorage.getItem('portfolioRole')||''}catch(e){}
  if(['data','admin','officer'].indexOf(role)<0)role='';
  document.querySelectorAll('a[data-home]').forEach(function(a){a.href='/'+(role?'#'+role:'')});
})();
