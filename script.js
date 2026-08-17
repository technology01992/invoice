const companyName = document.getElementById('companyName');
const clientName = document.getElementById('clientName');
const invoiceNumber = document.getElementById('invoiceNumber');
const invoiceDate = document.getElementById('invoiceDate');
const dueDate = document.getElementById('dueDate');
const taxRate = document.getElementById('taxRate');
const invoiceNotes = document.getElementById('invoiceNotes');
const itemsBody = document.getElementById('itemsBody');
const addItemButton = document.getElementById('addItemButton');
const printButton = document.getElementById('printButton');
const subtotalDisplay = document.getElementById('subtotalDisplay');
const taxDisplay = document.getElementById('taxDisplay');
const totalDisplay = document.getElementById('totalDisplay');
const previewCompany = document.getElementById('previewCompany');
const previewClient = document.getElementById('previewClient');
const previewNumber = document.getElementById('previewNumber');
const previewDate = document.getElementById('previewDate');
const previewDueDate = document.getElementById('previewDueDate');
const previewItems = document.getElementById('previewItems');
const previewSubtotal = document.getElementById('previewSubtotal');
const previewTax = document.getElementById('previewTax');
const previewTotal = document.getElementById('previewTotal');
const previewNotes = document.getElementById('previewNotes');

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value);
};

const createItemRow = (description = '', quantity = 1, price = 0) => {
  const row = document.createElement('tr');

  row.innerHTML = `
    <td><input class="item-description" type="text" placeholder="Description" value="${description}" /></td>
    <td><input class="item-quantity" type="number" min="0" value="${quantity}" /></td>
    <td><input class="item-price" type="number" min="0" step="0.01" value="${price}" /></td>
    <td class="item-total">${formatCurrency(quantity * price)}</td>
    <td><button class="delete-button" type="button">×</button></td>
  `;

  const descInput = row.querySelector('.item-description');
  const qtyInput = row.querySelector('.item-quantity');
  const priceInput = row.querySelector('.item-price');
  const totalCell = row.querySelector('.item-total');
  const deleteButton = row.querySelector('.delete-button');

  const updateRow = () => {
    const qty = Number(qtyInput.value) || 0;
    const price = Number(priceInput.value) || 0;
    totalCell.textContent = formatCurrency(qty * price);
    calculateTotals();
    renderPreview();
  };

  descInput.addEventListener('input', () => renderPreview());
  qtyInput.addEventListener('input', updateRow);
  priceInput.addEventListener('input', updateRow);
  deleteButton.addEventListener('click', () => {
    row.remove();
    calculateTotals();
    renderPreview();
  });

  return row;
};

const addItem = () => {
  itemsBody.appendChild(createItemRow('', 1, 0));
  calculateTotals();
  renderPreview();
};

const getItems = () => {
  return Array.from(itemsBody.querySelectorAll('tr')).map((row) => {
    return {
      description: row.querySelector('.item-description').value.trim() || 'Item',
      quantity: Number(row.querySelector('.item-quantity').value) || 0,
      price: Number(row.querySelector('.item-price').value) || 0,
    };
  });
};

const calculateTotals = () => {
  const items = getItems();
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const taxValue = subtotal * (Number(taxRate.value) / 100);
  const total = subtotal + taxValue;

  subtotalDisplay.textContent = formatCurrency(subtotal);
  taxDisplay.textContent = formatCurrency(taxValue);
  totalDisplay.textContent = formatCurrency(total);
};

const renderPreview = () => {
  previewCompany.textContent = companyName.value || 'Your Company';
  previewClient.textContent = `Bill to: ${clientName.value || 'Client Name'}`;
  previewNumber.textContent = invoiceNumber.value || 'Invoice #';
  previewDate.textContent = `Date: ${invoiceDate.value || new Date().toISOString().slice(0, 10)}`;
  previewDueDate.textContent = `Due: ${dueDate.value || ''}`;
  previewNotes.textContent = invoiceNotes.value || 'Thank you for your business!';

  const items = getItems();
  previewItems.innerHTML = items
    .map(
      (item) => `
      <tr>
        <td>${item.description}</td>
        <td>${item.quantity}</td>
        <td>${formatCurrency(item.price)}</td>
        <td>${formatCurrency(item.quantity * item.price)}</td>
      </tr>`
    )
    .join('');

  previewSubtotal.textContent = subtotalDisplay.textContent;
  previewTax.textContent = taxDisplay.textContent;
  previewTotal.textContent = totalDisplay.textContent;
};

const initDates = () => {
  const today = new Date().toISOString().slice(0, 10);
  invoiceDate.value = today;
  const due = new Date();
  due.setDate(due.getDate() + 30);
  dueDate.value = due.toISOString().slice(0, 10);
};

const init = () => {
  initDates();
  addItem();
  addItem();
  calculateTotals();
  renderPreview();

  companyName.addEventListener('input', renderPreview);
  clientName.addEventListener('input', renderPreview);
  invoiceNumber.addEventListener('input', renderPreview);
  invoiceDate.addEventListener('input', renderPreview);
  dueDate.addEventListener('input', renderPreview);
  taxRate.addEventListener('input', () => {
    calculateTotals();
    renderPreview();
  });
  invoiceNotes.addEventListener('input', renderPreview);
  addItemButton.addEventListener('click', addItem);
  printButton.addEventListener('click', () => window.print());
};

init();
