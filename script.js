/* script.js - lógica do site estático */
/* dados exemplo */
const CARS = [{
        id: "c1",
        nome: "Toyota Corolla",
        marca: "Toyota",
        ano: 2020,
        preco: 18500,
        descricao: "Estado impecável, revisão feita, garantia 6 meses.",
        imgSvg: svgDataUrl("#c1", "Toyota Corolla")
    },
    {
        id: "c2",
        nome: "Honda Civic",
        marca: "Honda",
        ano: 2019,
        preco: 17200,
        descricao: "Condução suave, apenas 45.000 km, manutenção em dia.",
        imgSvg: svgDataUrl("#c2", "Honda Civic")
    },
    {
        id: "c3",
        nome: "Ford Focus",
        marca: "Ford",
        ano: 2018,
        preco: 13800,
        descricao: "Bom histórico, pneus novos, pronto a usar.",
        imgSvg: svgDataUrl("#c3", "Ford Focus")
    }
];

function svgDataUrl(id, label) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 360'>
    <rect width='100%' height='100%' fill='#f8fafc'/>
    <g fill='#1e293b' font-family='Inter, sans-serif' text-anchor='middle'>
      <text x='50%' y='46%' font-size='24' font-weight='600'>${label}</text>
      <text x='50%' y='58%' font-size='14' fill='#475569'>AutoShowroom</text>
    </g>
  </svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

/* elementos principais */
const carsGrid = document.getElementById("carsGrid");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const noResults = document.getElementById("noResults");
const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("contactFeedback");
const yearSpan = document.getElementById("year");

/* modal */
const carModal = document.getElementById("carModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

/* util */
function formatMoney(n) { return n.toLocaleString("pt-PT", { style: "currency", currency: "EUR" }); }

/* render cards */
function renderCars(list) {
    carsGrid.innerHTML = "";
    if (!list || list.length === 0) {
        noResults.hidden = false;
        return;
    }
    noResults.hidden = true;
    list.forEach(car => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
      <div class="thumb"><img src="${car.imgSvg}" alt="${car.nome}" style="width:100%;height:100%;object-fit:cover;border-radius:8px" /></div>
      <div>
        <h3>${car.nome}</h3>
        <p>${car.marca} • ${car.ano}</p>
        <div class="meta">
          <small>${formatMoney(car.preco)}</small>
          <button data-id="${car.id}" class="details-btn">Detalhes</button>
        </div>
      </div>
    `;
        carsGrid.appendChild(div);
    });
    // attach detail click
    document.querySelectorAll(".details-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = btn.getAttribute("data-id");
            openModal(id);
        });
    });
}

/* open modal */
function openModal(id) {
    const car = CARS.find(c => c.id === id);
    if (!car) return;
    modalBody.innerHTML = `
    <div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">
      <div style="flex:1;min-width:220px"><img src="${car.imgSvg}" alt="${car.nome}" style="width:100%;border-radius:10px" /></div>
      <div style="flex:1;min-width:220px">
        <h3>${car.nome}</h3>
        <p style="color:#475569">${car.descricao}</p>
        <p><strong>Marca:</strong> ${car.marca}</p>
        <p><strong>Ano:</strong> ${car.ano}</p>
        <p><strong>Preço:</strong> ${formatMoney(car.preco)}</p>
        <div style="margin-top:12px">
          <button class="btn-primary" onclick="alert('Pedido de contacto enviado para o vendedor (simulação).')">Contactar vendedor</button>
        </div>
      </div>
    </div>
  `;
    carModal.setAttribute("aria-hidden", "false");
}

/* close modal */
modalClose.addEventListener("click", () => carModal.setAttribute("aria-hidden", "true"));
carModal.addEventListener("click", e => { if (e.target === carModal) carModal.setAttribute("aria-hidden", "true"); });

/* search / filter */
function populateBrands() {
    const brands = Array.from(new Set(CARS.map(c => c.marca))).sort();
    brands.forEach(b => {
        const opt = document.createElement("option");
        opt.value = b;
        opt.textContent = b;
        brandFilter.appendChild(opt);
    });
}

function doFilter() {
    const q = searchInput.value.trim().toLowerCase();
    const brand = brandFilter.value;
    let filtered = CARS.filter(c => {
        const matchesQ = c.nome.toLowerCase().includes(q) || c.marca.toLowerCase().includes(q);
        const matchesBrand = brand ? c.marca === brand : true;
        return matchesQ && matchesBrand;
    });
    renderCars(filtered);
}

/* contact form */
contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const msg = document.getElementById("contactMsg").value.trim();
    if (!nome || !email || !msg) {
        contactFeedback.textContent = "Preencha todos os campos.";
        contactFeedback.style.color = "crimson";
        return;
    }
    contactFeedback.textContent = "✅ Obrigado! Mensagem enviada (simulação).";
    contactFeedback.style.color = "green";
    contactForm.reset();
});

/* events */
searchInput.addEventListener("input", () => doFilter());
brandFilter.addEventListener("change", () => doFilter());
document.getElementById("clearBtn").addEventListener("click", () => {
    searchInput.value = "";
    brandFilter.value = "";
    doFilter();
});

/* init */
populateBrands();
renderCars(CARS);
yearSpan.textContent = new Date().getFullYear();