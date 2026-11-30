// Shared language switch for the case study pages. Each page defines window.T = {it:{...}, de:{...}}.
(function(){
  const T = window.T || {};
  const UI = {
    it:{"ui.back":"← Tutti i progetti","ui.home":"Torna al sito"},
    de:{"ui.back":"← Alle Projekte","ui.home":"Zurück zur Website"}
  };
  const nodes = [...document.querySelectorAll("[data-i18n]")];
  nodes.forEach(n => n.dataset.en = n.innerHTML);
  function setLang(l){
    nodes.forEach(n => {
      const k = n.dataset.i18n;
      n.innerHTML = (T[l] && T[l][k]) || (UI[l] && UI[l][k]) || n.dataset.en;
    });
    document.documentElement.lang = l;
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
    try { localStorage.setItem("lang", l); } catch(e){}
  }
  document.querySelectorAll(".lang button").forEach(b => b.onclick = () => setLang(b.dataset.lang));
  let saved = null; try { saved = localStorage.getItem("lang"); } catch(e){}
  const nav = (navigator.language || "en").slice(0,2);
  setLang(saved || (["it","de"].includes(nav) ? nav : "en"));
  document.getElementById("yr").textContent = new Date().getFullYear();
})();
