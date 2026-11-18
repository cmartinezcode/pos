/* =========================================================
   MOSTRADOR · inventario, ajustes y kardex
   ========================================================= */
import {
  S, $, $$, esc, parseNum, fmtMoney, fmtQty, fmtDate, toast, setStatus, api,
  openModal, confirmDialog, refreshBootstrap, updateHeader, stockClass
} from './core.js';

let allProducts = [];
let allMovements = [];
let searchTimer = null;

const MOV_LABELS = {
  inicial: 'Inicial',
  venta: 'Venta',
  anulacion: 'Anulación',
  entrada: 'Entrada',
  salida: 'Salida',
  ajuste: 'Ajuste'
};

async function loadInventory() {
  const q = $('#invSearch')?.value.trim() || '';
  try {
    const [data, movements] = await Promise.all([
      api('/api/products?limit=2000'),
      api(`/api/movements?limit=160&q=${encodeURIComponent(q)}`)
    ]);
    allProducts = Array.isArray(data.items) ? data.items : [];
    allMovements = Array.isArray(movements) ? movements : [];
    renderInventory();
    renderMovements();
  } catch (err) {
    toast(err.message, 'error');
  }
}

function filteredProducts() {
  const q = ($('#invSearch')?.value || '').trim().toLowerCase();
  const lowOnly = $('#invLowOnly')?.checked;
  return allProducts.filter((p) => {
    if (lowOnly && !(Number(p.stock) <= Number(p.min_stock))) return false;
    if (!q) return true;
    return [p.name, p.sku, p.barcode, p.measure, p.material, p.brand, p.category_name, p.location]
      .filter(Boolean).join(' ').toLowerCase().includes(q);
  });
}

function renderInventory() {
  const rows = filteredProducts();
  const body = $('#invBody');
  if (!body) return;
  body.innerHTML = rows.map((p) => {
    const low = Number(p.stock) <= Number(p.min_stock);
    const value = Number(p.stock) * Number(p.cost_price);
    return `<tr>
      <td><span class="code">${esc(p.sku || '—')}</span></td>
      <td class="name-cell"><strong>${esc(p.name)}</strong>
        <small>${esc([p.measure, p.location].filter(Boolean).join(' · ') || 'Sin ubicación')}</small></td>
      <td>${esc(p.category_name || '—')}</td>
      <td class="num ${stockClass(p.stock, p.min_stock)}">${fmtQty(p.stock)} <span class="dim">${esc(p.unit_abbr || '')}</span></td>
      <td class="num">${fmtQty(p.min_stock)}</td>
      <td class="num">${fmtMoney(p.cost_price)}</td>
      <td class="num">${fmtMoney(value)}</td>
      <td>${low ? '<span class="warn">BAJO MÍNIMO</span>' : '<span class="dim">OK</span>'}</td>
      <td class="actions-col"><button type="button" class="btn" data-adjust="${p.id}">Ajustar</button></td>
    </tr>`;
  }).join('');
  if ($('#invEmpty')) $('#invEmpty').hidden = rows.length > 0;

  const refs = allProducts.length;
  const cost = allProducts.reduce((sum, p) => sum + Number(p.stock) * Number(p.cost_price), 0);
  const sale = allProducts.reduce((sum, p) => sum + Number(p.stock) * Number(p.sale_price), 0);
  const low = allProducts.filter((p) => Number(p.stock) <= Number(p.min_stock)).length;
  if ($('#invProducts')) $('#invProducts').textContent = String(refs);
  if ($('#invCost')) $('#invCost').textContent = fmtMoney(cost);
  if ($('#invSale')) $('#invSale').textContent = fmtMoney(sale);
  if ($('#invLow')) $('#invLow').textContent = String(low);
}

function renderMovements() {
  const body = $('#movBody');
  if (!body) return;
  body.innerHTML = allMovements.map((m) => {
    const qty = Number(m.qty);
    const cls = qty < 0 ? 'danger' : qty > 0 ? 'stock-ok' : 'dim';
    return `<tr>
      <td class="dim">${fmtDate(m.created_at)}</td>
      <td class="item-name">${esc(m.product_name)} <span class="code">${esc(m.sku || '')}</span></td>
      <td>${esc(MOV_LABELS[m.type] || m.type)}</td>
      <td class="num ${cls}">${qty > 0 ? '+' : ''}${fmtQty(qty)} ${esc(m.unit_abbr || '')}</td>
      <td class="num">${fmtQty(m.stock_after)}</td>
      <td class="dim">${esc(m.note || '')}</td>
    </tr>`;
  }).join('');
  if ($('#movEmpty')) $('#movEmpty').hidden = allMovements.length > 0;
}

export async function openAdjustModal(id) {
  let product;
  try {
    product = allProducts.find((p) => p.id === id) || await api(`/api/products/${id}`);
  } catch (err) {
    toast(err.message, 'error');
    return;
  }
  const { close } = openModal({
    title: `Ajustar inventario · ${product.name}`,
    className: 'small',
    html: `
      <div class="kpis" style="grid-template-columns:1fr 1fr;margin-bottom:12px">
        <div class="kpi"><span>Stock actual</span><b>${fmtQty(product.stock)} ${esc(product.unit_abbr || '')}</b></div>
        <div class="kpi"><span>Mínimo</span><b>${fmtQty(product.min_stock)}</b></div>
      </div>
      <form data-adjust-form class="form-grid">
        <label>Tipo de movimiento
          <select name="type">
            <option value="entrada">Entrada / compra</option>
            <option value="salida">Salida / pérdida</option>
            <option value="ajuste">Ajuste por conteo</option>
          </select>
        </label>
        <label><span data-qty-label>Cantidad que entra</span>
          <input name="qty" inputmode="decimal" value="1" autocomplete="off">
        </label>
        <label class="f2">Nota / referencia
          <input name="note" autocomplete="off" placeholder="Ej: compra factura 123, merma...">
        </label>
        <div class="mini-note f2" data-adjust-hint>La entrada suma al stock actual.</div>
        <div class="form-actions f2">
          <button type="button" class="btn" data-adjust-cancel>Cancelar</button>
          <button type="submit" class="btn primary">APLICAR AJUSTE</button>
        </div>
      </form>`,
    onMount(modal, closeFn) {
      const form = $('[data-adjust-form]', modal);
      const qtyLabel = $('[data-qty-label]', modal);
      const hint = $('[data-adjust-hint]', modal);
      const typeEl = form.elements.type;
      const qtyEl = form.elements.qty;
      const updateHint = () => {
        if (typeEl.value === 'entrada') {
          qtyLabel.textContent = 'Cantidad que entra';
          hint.textContent = 'La entrada suma al stock actual.';
        } else if (typeEl.value === 'salida') {
          qtyLabel.textContent = 'Cantidad que sale';
          hint.textContent = 'La salida resta al stock actual.';
        } else {
          qtyLabel.textContent = 'Conteo final real';
          hint.textContent = 'Escribe cuántas unidades contaste físicamente.';
        }
      };
      typeEl.addEventListener('change', updateHint);
      $('[data-adjust-cancel]', modal).addEventListener('click', () => closeFn());
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const type = typeEl.value;
        const qty = parseNum(qtyEl.value);
        if (type !== 'ajuste' && qty <= 0) {
          toast('La cantidad debe ser mayor que cero.', 'warn');
          qtyEl.focus();
          return;
        }
        if (type === 'ajuste' && qty < 0) {
          toast('El conteo no puede ser negativo.', 'warn');
          return;
        }
        const submit = $('button[type="submit"]', form);
        submit.disabled = true;
        submit.textContent = 'APLICANDO...';
        try {
          const result = await api(`/api/products/${id}/adjust`, {
            method: 'POST',
            body: { type, qty, note: form.elements.note.value }
          });
          closeFn();
          toast(`Stock de ${product.name}: ${fmtQty(result.stock_after)} ${product.unit_abbr || ''}.`, 'ok');
          await refreshBootstrap();
          updateHeader();
          await loadInventory();
          setStatus(`Ajuste aplicado a ${product.name}.`);
        } catch (err) {
          toast(err.message, 'error', 6000);
          submit.disabled = false;
          submit.textContent = 'APLICAR AJUSTE';
        }
      });
      setTimeout(() => { qtyEl.focus(); qtyEl.select(); }, 40);
    }
  });
  return close;
}

/* Carga inicial de mercancía: fija cantidades y costos de varias
   referencias en una sola operación y deja el kardex marcado. */
export async function openInitialLoadModal() {
  let products = [];
  try {
    const data = await api('/api/products?limit=2000');
    products = (Array.isArray(data.items) ? data.items : []).filter((p) => Number(p.active ?? 1) !== 0);
  } catch (err) {
    toast(err.message, 'error');
    return;
  }
  if (!products.length) {
    toast('No hay productos para cargar. Crea las referencias primero.', 'warn');
    return;
  }

  const rows = products
    .slice()
    .sort((a, b) => String(a.name).localeCompare(String(b.name), 'es'))
    .map((p) => {
      const search = [p.name, p.sku, p.barcode, p.measure, p.category_name, p.location]
        .filter(Boolean).join(' ').toLowerCase();
      return `<tr data-initial-row data-search="${esc(search)}" data-stock="${Number(p.stock) || 0}">
        <td class="name-cell"><strong>${esc(p.name)}</strong>
          <small>${esc([p.sku, p.category_name, p.measure].filter(Boolean).join(' · ') || 'Sin código')}</small></td>
        <td class="num dim" data-label="Stock">${fmtQty(p.stock)} <span>${esc(p.unit_abbr || '')}</span></td>
        <td class="num" data-label="Cantidad"><input class="cell-input" data-initial-qty data-id="${p.id}"
              inputmode="decimal" autocomplete="off" placeholder="0" aria-label="Cantidad inicial de ${esc(p.name)}"></td>
        <td class="num" data-label="Costo"><input class="cell-input" data-initial-cost data-id="${p.id}"
              inputmode="decimal" autocomplete="off" value="${Number(p.cost_price) || 0}" aria-label="Costo de ${esc(p.name)}"></td>
        <td class="num" data-label="Precio"><input class="cell-input" data-initial-price data-id="${p.id}"
              inputmode="decimal" autocomplete="off" value="${Number(p.sale_price) || 0}" aria-label="Precio de venta de ${esc(p.name)}"></td>
        <td class="num" data-label="Subtotal" data-initial-subtotal>$ 0</td>
      </tr>`;
    })
    .join('');

  const { close } = openModal({
    title: 'Carga inicial de mercancía',
    className: 'wide',
    html: `
      <div class="initial-load">
        <div class="initial-load-bar">
          <input class="search-input" data-initial-search placeholder="Filtrar por nombre, código o medida..." autocomplete="off">
          <label class="check"><input type="checkbox" data-initial-empty checked> Solo referencias sin stock</label>
          <span class="dim" data-initial-count></span>
        </div>
        <div class="mini-note">Escribe lo que llegó de cada referencia. La cantidad guardada reemplaza el stock actual y queda registrada en el kardex como “Inicial”. Los precios se pueden dejar en cero y ajustar después.</div>
        <div class="table-wrap initial-load-wrap">
          <table class="data initial-load-table">
            <thead>
              <tr><th>Producto</th><th class="num">Stock</th><th class="num">Cantidad</th><th class="num">Costo unitario</th><th class="num">Precio venta</th><th class="num">Subtotal costo</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="initial-load-total">
          <span><b data-initial-products>0</b> referencias</span>
          <span><b data-initial-units>0</b> unidades</span>
          <span class="initial-load-value">Total costo <b data-initial-value>$ 0</b></span>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" data-initial-cancel>Cancelar</button>
          <button type="button" class="btn primary" data-initial-save>GUARDAR CARGA</button>
        </div>
      </div>`,
    onMount(modal, closeFn) {
      const qtyEls = $$('[data-initial-qty]', modal);
      const costEls = $$('[data-initial-cost]', modal);
      const priceEls = $$('[data-initial-price]', modal);
      const searchEl = $('[data-initial-search]', modal);
      const emptyOnlyEl = $('[data-initial-empty]', modal);
      const saveBtn = $('[data-initial-save]', modal);

      const totals = () => {
        let count = 0;
        let units = 0;
        let value = 0;
        for (const qtyEl of qtyEls) {
          const row = qtyEl.closest('[data-initial-row]');
          const qty = parseNum(qtyEl.value);
          const cost = parseNum($('[data-initial-cost]', row)?.value);
          const subtotal = qty > 0 ? qty * cost : 0;
          const cell = $('[data-initial-subtotal]', row);
          if (cell) cell.textContent = fmtMoney(subtotal);
          if (qty > 0) {
            count += 1;
            units += qty;
            value += subtotal;
          }
        }
        $('[data-initial-products]', modal).textContent = String(count);
        $('[data-initial-units]', modal).textContent = fmtQty(units);
        $('[data-initial-value]', modal).textContent = fmtMoney(value);
        return { count, units, value };
      };

      const filter = () => {
        const q = searchEl.value.trim().toLowerCase();
        const emptyOnly = emptyOnlyEl.checked;
        let visible = 0;
        for (const row of $$('[data-initial-row]', modal)) {
          const noStock = Number(row.dataset.stock) <= 0;
          const show = (!emptyOnly || noStock) && (!q || row.dataset.search.includes(q));
          row.hidden = !show;
          if (show) visible += 1;
        }
        $('[data-initial-count]', modal).textContent = `${visible} de ${products.length} referencias`;
      };

      modal.addEventListener('input', (e) => {
        if (e.target.matches('[data-initial-qty], [data-initial-cost]')) totals();
        if (e.target === searchEl) filter();
      });
      emptyOnlyEl.addEventListener('change', filter);
      $('[data-initial-cancel]', modal).addEventListener('click', () => closeFn());

      modal.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' || !e.target.matches('[data-initial-qty], [data-initial-cost], [data-initial-price]')) return;
        e.preventDefault();
        const all = [...qtyEls, ...costEls, ...priceEls];
        const idx = all.indexOf(e.target);
        const next = all[idx + 1];
        if (next) { next.focus(); next.select?.(); }
      });

      saveBtn.addEventListener('click', async () => {
        const items = qtyEls
          .map((qtyEl) => {
            const row = qtyEl.closest('[data-initial-row]');
            const qty = parseNum(qtyEl.value);
            if (qty <= 0) return null;
            return {
              product_id: Number(qtyEl.dataset.id),
              qty,
              cost: parseNum($('[data-initial-cost]', row)?.value),
              price: parseNum($('[data-initial-price]', row)?.value)
            };
          })
          .filter(Boolean);
        if (!items.length) {
          toast('Escribe al menos una cantidad mayor que cero.', 'warn');
          qtyEls.find((el) => !el.closest('[data-initial-row]').hidden)?.focus();
          return;
        }
        const sum = totals();
        const ok = await confirmDialog(
          `Se guardará el stock de <b>${sum.count}</b> referencia(s) con <b>${fmtQty(sum.units)}</b> unidades por un costo total de <b>${fmtMoney(sum.value)}</b>. ` +
          'Las cantidades reemplazan el stock actual de cada referencia.',
          { title: 'Confirmar carga inicial', okLabel: 'Sí, guardar carga' }
        );
        if (!ok) return;
        saveBtn.disabled = true;
        saveBtn.textContent = 'GUARDANDO...';
        try {
          const result = await api('/api/inventory/initial', {
            method: 'POST',
            body: { items, note: 'Carga inicial de mercancía' }
          });
          closeFn();
          toast(`Carga inicial guardada: ${result.products} referencias, ${fmtQty(result.units)} unidades.`, 'ok', 6000);
          setStatus(`Carga inicial aplicada: ${fmtQty(result.units)} unidades.`);
          await refreshBootstrap();
          updateHeader();
          await loadInventory();
        } catch (err) {
          toast(err.message, 'error', 7000);
          saveBtn.disabled = false;
          saveBtn.textContent = 'GUARDAR CARGA';
        }
      });

      filter();
      totals();
      setTimeout(() => searchEl.focus(), 40);
    }
  });
  return close;
}

export function initInventory() {
  const search = $('#invSearch');
  search?.addEventListener('input', () => {
    renderInventory();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(async () => {
      const q = search.value.trim();
      try {
        allMovements = await api(`/api/movements?limit=160&q=${encodeURIComponent(q)}`);
        renderMovements();
      } catch { /* ignorar */ }
    }, 180);
  });
  $('#invLowOnly')?.addEventListener('change', renderInventory);
  $('#btnInvRefresh')?.addEventListener('click', loadInventory);
  $('#btnInitialLoad')?.addEventListener('click', openInitialLoadModal);
  $('#invBody')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-adjust]');
    if (btn) openAdjustModal(Number(btn.dataset.adjust));
  });
  document.addEventListener('mostrador:adjust-product', (e) => {
    if (e.detail?.id) openAdjustModal(Number(e.detail.id));
  });
}

export async function loadInventoryView() {
  await loadInventory();
  setTimeout(() => $('#invSearch')?.focus(), 30);
}

export { loadInventory };
