const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const questionInput = document.getElementById("questionInput");
const quickBar = document.getElementById("quickBar");

const knowledgeBase = [
  {
    keys: ["hack", "legal", "ethical", "bandit", "overthewire", "tryhackme", "portswigger"],
    answer:
      "Para sa legal na practice:\n1. Gumamit ng authorized platforms gaya ng OverTheWire (Bandit/Natas), TryHackMe, o PortSwigger Web Security Academy.\n2. Pag-aralan muna ang networking, Linux commands, at web basics.\n3. Huwag mag-test sa targets na walang malinaw na pahintulot."
  },
  {
    keys: ["pydroid", "server", "http.server", "8080", "filenotfounderror"],
    answer:
      "Sa Pydroid 3:\n1. Siguraduhing tama at nage-exist ang folder path sa os.chdir(...).\n2. Gumamit ng http.server o socketserver sa 127.0.0.1:8080.\n3. Buksan ang http://127.0.0.1:8080 sa browser para i-preview ang files."
  },
  {
    keys: ["termux", "x11", "xfce", "flash", "root", "desktop"],
    answer:
      "Sa Termux at X11:\n- Ang Termux ay para sa Linux CLI, SSH, scripts, at local tools.\n- Ang X11/XFCE ay para sa graphical desktop display sa loob ng Termux.\n- Hindi pang-flash ng Android firmware/partitions ang Termux o X11."
  },
  {
    keys: ["spck", "css", "style", "image", "memory", "glow", "ilaw"],
    answer:
      "Sa Spck Editor:\n- Paghiwalayin ang index.html at style.css, at i-link ito gamit ang <link rel=\"stylesheet\" href=\"style.css\" />.\n- Para sa malinaw na larawan, gamitin ang object-fit: cover; at tamang height sa img class.\n- Para sa side glow, gumamit ng fixed bars at box-shadow/blur."
  }
];

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function generateReply(query) {
  const lower = query.toLowerCase();
  for (const item of knowledgeBase) {
    if (item.keys.some((k) => lower.includes(k))) {
      return item.answer;
    }
  }
  return `Nakuha ang tanong mo: "${query}"\n\nPuwede mong ilagay dito ang mas detalyadong tanong o code/error mo para mas tukoy ang sagot na makuha mo.`;
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = questionInput.value.trim();
  if (!q) return;
  addMessage(q, "user");
  questionInput.value = "";
  setTimeout(() => {
    addMessage(generateReply(q), "ai");
  }, 180);
});

quickBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  const q = btn.dataset.q;
  addMessage(q, "user");
  setTimeout(() => {
    addMessage(generateReply(q), "ai");
  }, 180);
});
