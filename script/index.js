// Deshi-Deals style helper
function getElement(id) {
  return document.getElementById(id);
}

/* -------------------- State -------------------- */
const services = [
  {
    id: "national",
    nameBn: "জাতীয় জরুরি সেবা",
    nameEn: "National Emergency",
    number: "999",
    categoryBn: "সার্বজনীন",
    categoryEn: "All",
    icon: "./assets/emergency.png",
  },
  {
    id: "police",
    nameBn: "পুলিশ",
    nameEn: "Police",
    number: "999",
    categoryBn: "পুলিশ",
    categoryEn: "Police",
    icon: "./assets/police.png",
  },
  {
    id: "fire",
    nameBn: "ফায়ার সার্ভিস",
    nameEn: "Fire Service",
    number: "999",
    categoryBn: "ফায়ার",
    categoryEn: "Fire",
    icon: "./assets/fire-service.png",
  },
  {
    id: "ambulance",
    nameBn: "অ্যাম্বুলেন্স",
    nameEn: "Ambulance",
    number: "1994-999999",
    categoryBn: "স্বাস্থ্য",
    categoryEn: "Health",
    icon: "./assets/ambulance.png",
  },
  {
    id: "women-child",
    nameBn: "নারী ও শিশু সহায়তা",
    nameEn: "Women & Child Helpline",
    number: "109",
    categoryBn: "সহায়তা",
    categoryEn: "Help",
    icon: "./assets/emergency.png",
  },
  {
    id: "anti-corruption",
    nameBn: "দুদক",
    nameEn: "Anti-Corruption",
    number: "106",
    categoryBn: "সরকারি",
    categoryEn: "Govt.",
    icon: "./assets/emergency.png",
  },
  {
    id: "electricity",
    nameBn: "বিদ্যুৎ হেল্পলাইন",
    nameEn: "Electricity Outage",
    number: "16216",
    categoryBn: "বিদ্যুৎ",
    categoryEn: "Electricity",
    icon: "./assets/emergency.png",
  },
  {
    id: "brac",
    nameBn: "ব্র্যাক",
    nameEn: "Brac",
    number: "16445",
    categoryBn: "এনজিও",
    categoryEn: "NGO",
    icon: "./assets/brac.png",
  },
  {
    id: "railway",
    nameBn: "বাংলাদেশ রেলওয়ে",
    nameEn: "Bangladesh Railway",
    number: "163",
    categoryBn: "পরিবহন",
    categoryEn: "Travel",
    icon: "./assets/Bangladesh-Railway.png",
  },
];

let hearts = 0;
let coins = 100;
let copies = 0;

/* -------------------- Render Cards -------------------- */
function renderCards() {
  const container = getElement("cardsContainer");
  container.innerHTML = services
    .map((s) => {
      return `
      <div class="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <div class="flex items-start justify-between">
          <div class="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center">
            <img src="${s.icon}" alt="${s.nameEn}" class="w-7 h-7 object-contain" />
          </div>

          <button
            class="btn btn-ghost btn-sm p-1"
            title="Like"
            data-action="heart"
            data-id="${s.id}"
          >
            <!-- heart outline -->
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
              viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="text-gray-500 hover:text-rose-500 transition">
              <path d="M20.8 4.6c-1.4-1.4-3.6-1.4-5 0L12 8.4 8.2 4.6c-1.4-1.4-3.6-1.4-5 0s-1.4 3.6 0 5L12 21l8.8-11.4c1.4-1.4 1.4-3.6 0-5z"></path>
            </svg>
          </button>
        </div>

        <div class="mt-4">
          <h3 class="text-lg font-extrabold text-gray-900">${s.nameBn}</h3>
          <p class="text-sm text-gray-500">${s.nameEn}</p>

          <p class="mt-4 text-3xl font-extrabold text-gray-900">${s.number}</p>

          <span class="mt-2 inline-block px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-sm">
            ${s.categoryBn}
          </span>
        </div>

        <div class="mt-6 flex gap-3">
          <button
            class="btn btn-outline rounded-xl flex-1"
            data-action="copy"
            data-id="${s.id}"
          >
            <!-- copy icon -->
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
              viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            Copy
          </button>

          <button
            class="btn btn-success rounded-xl flex-1 text-white"
            data-action="call"
            data-id="${s.id}"
          >
            <!-- phone icon -->
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
              viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L6.1 7.9a16 16 0 0 0 7.99 7.99l1.57-1.05a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92z"></path>
            </svg>
            Call
          </button>
        </div>
      </div>
    `;
    })
    .join("");
}

/* -------------------- Counters -------------------- */
function syncCounters() {
  getElement("heartCount").innerText = hearts;
  getElement("coinCount").innerText = coins;
  getElement("copyCount").innerText = copies;
}

/* -------------------- Clipboard (with fallback) -------------------- */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // fallback
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

/* -------------------- History -------------------- */
function getTimeNow() {
  // matches figma-like time (e.g. 11:36:58 AM)
  return new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function addToHistory(service) {
  const historyList = getElement("historyList");

  const div = document.createElement("div");
  div.className = "bg-gray-50 rounded-xl p-3 flex items-center justify-between";

  div.innerHTML = `
    <div>
      <p class="font-bold text-gray-900 leading-tight">${service.nameBn}</p>
      <p class="text-sm text-gray-600">${service.number}</p>
    </div>
    <p class="text-xs text-gray-500">${getTimeNow()}</p>
  `;

  // latest on top
  historyList.prepend(div);
}

/* -------------------- Events (Delegation like Deshi-Deals) -------------------- */
getElement("cardsContainer").addEventListener("click", async function (e) {
  const btn = e.target.closest("button");
  if (!btn) return;

  const action = btn.dataset.action;
  const id = btn.dataset.id;

  if (!action || !id) return;

  const service = services.find((s) => s.id === id);
  if (!service) return;

  if (action === "heart") {
    hearts += 1;
    syncCounters();
    return;
  }

  if (action === "copy") {
    const ok = await copyText(service.number);
    if (ok) {
      copies += 1;
      syncCounters();
      alert(`✅ কপি হয়েছে: ${service.number}`);
    } else {
      alert("❌ কপি করা যায়নি। আবার চেষ্টা করো।");
    }
    return;
  }

  if (action === "call") {
    if (coins < 20) {
      alert("❌ পর্যাপ্ত কয়েন নেই! কল করতে কমপক্ষে ২০ কয়েন প্রয়োজন।");
      return;
    }

    coins -= 20;
    syncCounters();

    alert(`📞 কল করা হচ্ছে: ${service.nameBn} (${service.number})`);
    addToHistory(service);
    return;
  }
});

/* -------------------- Clear History -------------------- */
getElement("clearHistoryBtn").addEventListener("click", function () {
  getElement("historyList").innerHTML = "";
});

/* -------------------- Init -------------------- */
renderCards();
syncCounters();
