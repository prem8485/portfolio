const views = {
  teach: {
    pitch: "I teach AI, ML and IoT through projects, mentor student research and run technical workshops.",
    proof: ["Bihar STET qualified (2026)", "Teaching at engineering colleges since Sept 2024", "MCA in AI and ML from Chandigarh University"]
  },
  data: {
    pitch: "I turn raw data into models, dashboards and automated reports with Python.",
    proof: ["Cut weekly reporting workload by 80%", "Forecasting and customer segmentation pipelines", "NLP sentiment analysis with SpaCy and BERT"]
  }
};

const buttons = document.querySelectorAll("[data-view]");
function showView(name) {
  buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset.view === name));
  document.getElementById("pitch").textContent = views[name].pitch;
  document.getElementById("proof").innerHTML = views[name].proof.map(t => `<li>${t}</li>`).join("");
  document.querySelectorAll(".job").forEach(j => j.classList.toggle("focus", j.dataset.tag === name));
}
buttons.forEach(b => b.addEventListener("click", () => showView(b.dataset.view)));
showView("teach");

const menu = document.getElementById("menu");
const links = document.getElementById("links");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", links.classList.toggle("open")));
links.addEventListener("click", () => { links.classList.remove("open"); menu.setAttribute("aria-expanded", false); });

const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) links.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section[id]").forEach(s => observer.observe(s));

document.getElementById("copy").addEventListener("click", async e => {
  const email = "kumarprempatel4@gmail.com";
  try { await navigator.clipboard.writeText(email); e.target.textContent = "Email copied"; }
  catch { e.target.textContent = email; }
});

document.getElementById("year").textContent = new Date().getFullYear();
