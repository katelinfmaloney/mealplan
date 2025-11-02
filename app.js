
const SAMPLE_PLAN = {
  "week_start": "2025-11-02",
  "dinners": [
    {
      "day": "Sunday",
      "title": "Balsamic Sausage, Peppers & Potatoes (sheet-pan)",
      "notes": "425\u00b0F, 30\u201335 min"
    },
    {
      "day": "Monday",
      "title": "Creamy Sun-Dried Tomato Chicken Pasta",
      "notes": "30\u201335 min"
    },
    {
      "day": "Tuesday",
      "title": "Turkey Chili + Cornbread (slow-cooker)",
      "notes": "Load AM, 6\u20138 hr low"
    },
    {
      "day": "Wednesday",
      "title": "Veggie Fried Rice w/ Edamame (meatless)",
      "notes": "15\u201320 min stir-fry"
    },
    {
      "day": "Thursday",
      "title": "Lemon-Garlic Salmon, Green Beans & Potatoes (fish)",
      "notes": "Sheet-pan, 25\u201330 min"
    }
  ],
  "lunches": [
    {
      "day": "Monday",
      "title": "Chicken Caesar Bowl (air fryer/cold)",
      "notes": "Use rotisserie or seared chicken"
    },
    {
      "day": "Tuesday",
      "title": "Caprese Pesto Quinoa (cold)",
      "notes": "Mozz pearls, tomatoes, basil"
    },
    {
      "day": "Wednesday",
      "title": "Crispy Tofu Rice Bowl (air fryer)",
      "notes": "Spicy mayo & cukes"
    },
    {
      "day": "Thursday",
      "title": "Leftover Turkey Chili (microwave)",
      "notes": "Lime-yogurt swirl"
    },
    {
      "day": "Friday",
      "title": "Lemon-Dill Salmon & Quinoa (cold/microwave)",
      "notes": "Use Thu leftovers"
    }
  ],
  "grocery": {
    "Produce": [
      "Lemons (4)",
      "Garlic",
      "Onions (3)",
      "Bell peppers (3)",
      "Baby potatoes (3 lb)",
      "Green beans (1 lb)",
      "Scallions",
      "Cucumbers (2)",
      "Arugula (5 oz)",
      "Basil",
      "Limes (2)",
      "Cherry tomatoes (2 pints)"
    ],
    "Meat/Seafood": [
      "Italian chicken sausage (1\u20131.5 lb)",
      "Salmon fillets (4)",
      "Ground turkey (2 lb)",
      "Rotisserie chicken (1) or 1.5 lb raw"
    ],
    "Dairy/Deli": [
      "Mozzarella pearls",
      "Parmesan",
      "Plain Greek yogurt"
    ],
    "Pantry": [
      "Quinoa",
      "Jasmine/long-grain rice",
      "Rigatoni/penne",
      "Sun-dried tomatoes in oil",
      "Balsamic vinegar",
      "Olive oil",
      "Soy sauce",
      "Sesame oil",
      "Sriracha",
      "Mayo",
      "Cornbread mix",
      "Crushed tomatoes (28 oz)",
      "Tomato paste",
      "Black beans (2)",
      "Kidney beans (1)",
      "Chili powder",
      "Cumin",
      "Smoked paprika",
      "Oregano",
      "Garlic powder",
      "Sesame seeds"
    ],
    "Bakery": [
      "Tortillas/wraps",
      "Crusty bread (optional)"
    ],
    "Frozen": [
      "Edamame (12\u201316 oz)"
    ]
  }
};

const STORAGE_KEY = "mealplan.v1";

function $(id){ return document.getElementById(id); }

function loadPlan(){ 
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : SAMPLE_PLAN;
}

function savePlan(plan){ localStorage.setItem(STORAGE_KEY, JSON.stringify(plan)); }

function renderPlan(plan){
  // week
  $('weekStart').value = plan.week_start ?? '';
  // dinners
  const dinnerList = $('dinnerList');
  dinnerList.innerHTML = '';
  for (let i=0;i<plan.dinners.length;i++) {
    const d = plan.dinners[i];
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
      <div style="flex:0 0 84px;"><div class="small">{d.day}</div></div>
      <div>
        <input type="text" value="${'}d.title{'}" data-type="dinner-title" data-index="${'}i{'}">
        <div class="small">${'}d.notes || {'}</div>
      </div>
      <div style="flex:0 0 auto;">
        <button class="ghost" data-type="edit-notes" data-kind="dinner" data-index="${'}i{'}">Notes</button>
      </div>`;
    dinnerList.appendChild(div);
  }
  // lunches
  const lunchList = $('lunchList');
  lunchList.innerHTML = '';
  for (let i=0;i<plan.lunches.length;i++) {
    const d = plan.lunches[i];
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
      <div style="flex:0 0 84px;"><div class="small">{d.day}</div></div>
      <div>
        <input type="text" value="${'}d.title{'}" data-type="lunch-title" data-index="${'}i{'}">
        <div class="small">${'}d.notes || {'}</div>
      </div>
      <div style="flex:0 0 auto;">
        <button class="ghost" data-type="edit-notes" data-kind="lunch" data-index="${'}i{'}">Notes</button>
      </div>`;
    lunchList.appendChild(div);
  }
  // grocery
  const container = $('grocerySections');
  container.innerHTML = '';
  Object.entries(plan.grocery).forEach(([section, items]) => {
    const s = document.createElement('div');
    s.className = 'card';
    s.style.background = '#0f1216';
    s.style.border = '1px dashed #2b3240';
    s.style.marginBottom = '10px';
    const list = items.map((it, idx) => `
      <label class="item" style="background:#0b0e12;">
        <input type="checkbox" data-type="grocery" data-section="${'}section{'}" data-index="${'}idx{'}" style="margin-right:10px;">
        <div class="item-title">${'}it{'}</div>
      </label>`).join('');
    s.innerHTML = `<h3 style="margin-top:0;">${'}section{'}</h3>` + list;
    container.appendChild(s);
  });
}

function attachEvents(){
  // Tabs
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      ['dinners','lunches','grocery','export'].forEach(id => $(''+id).style.display='none');
      $(tab.dataset.tab).style.display = 'block';
    });
  });

  // Save
  $('savePlan').addEventListener('click', () => {
    const plan = collectPlanFromUI();
    savePlan(plan);
    alert('Saved!');
  });

  // Notes editing
  document.body.addEventListener('click', (e)=>{
    const t = e.target;
    if (t.dataset.type === 'edit-notes') {
      const kind = t.dataset.kind;
      const idx = parseInt(t.dataset.index,10);
      const plan = collectPlanFromUI();
      const curr = kind==='dinner' ? plan.dinners[idx].notes : plan.lunches[idx].notes;
      const next = prompt('Notes:', curr || '');
      if (next !== null) {
        if (kind==='dinner') plan.dinners[idx].notes = next; else plan.lunches[idx].notes = next;
        savePlan(plan);
        renderPlan(plan);
      }
    }
  });

  // Grocery checkboxes
  document.body.addEventListener('change', (e)=>{
    const t = e.target;
    if (t.dataset.type === 'grocery') {
      const plan = loadPlan();
      // We won't persist checkbox state per-item to keep data tidy; rely on browser 'checked' memory per session.
    }
  });

  // Export / Import
  $('exportBtn').addEventListener('click', ()=>{ $('jsonBox').value = JSON.stringify(loadPlan(), null, 2); });
  $('copyBtn').addEventListener('click', ()=>{ navigator.clipboard.writeText($('jsonBox').value || JSON.stringify(loadPlan(), null, 2)); alert('Copied!'); });
  $('importBtn').addEventListener('click', ()=>{
    try {
      const data = JSON.parse($('jsonBox').value);
      savePlan(data); renderPlan(data); alert('Imported!');
    } catch(e) { alert('Invalid JSON'); }
  });
  $('resetBtn').addEventListener('click', ()=>{ savePlan(SAMPLE_PLAN); renderPlan(SAMPLE_PLAN); });
}

function collectPlanFromUI(){
  const plan = loadPlan();
  plan.week_start = $('weekStart').value || plan.week_start;
  document.querySelectorAll('input[data-type="dinner-title"]').forEach(inp=>{
    plan.dinners[parseInt(inp.dataset.index,10)].title = inp.value;
  });
  document.querySelectorAll('input[data-type="lunch-title"]').forEach(inp=>{
    plan.lunches[parseInt(inp.dataset.index,10)].title = inp.value;
  });
  return plan;
}

document.addEventListener('DOMContentLoaded', () => {
  const plan = loadPlan();
  renderPlan(plan);
  attachEvents();
});
