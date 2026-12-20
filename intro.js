(()=>{
function revealTarget(hash) {
 const target = document.getElementById(hash.slice(1));
 if (!target) return;
 const drawer = target.closest('details');
 if (drawer) {
   drawer.open = true;
   requestAnimationFrame(() => target.scrollIntoView());
 }
}
window.addEventListener('hashchange', () => revealTarget(location.hash));
document.addEventListener('click', event => {
 const link = event.target.closest('a[href^="#"]');
 if (link && link.hash === location.hash) revealTarget(link.hash);
});
revealTarget(location.hash);
})()
