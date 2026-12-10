const STORAGE_KEY = "mini-khata-data";

function loadSavedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(khata.getData()));
}

const khata = createKhata(loadSavedData());

const messageBox = document.getElementById("message");
const customerForm = document.getElementById("customer-form");
const udhaarForm = document.getElementById("udhaar-form");
const paymentForm = document.getElementById("payment-form");
const udhaarPhoneSelect = document.getElementById("udhaar-phone");
const paymentPhoneSelect = document.getElementById("payment-phone");
const customersList = document.getElementById("customers-list");

function todayString() {
  return new Date().toISOString().slice(0, 10);
}

function showMessage(text, isError) {
  messageBox.textContent = text;
  messageBox.className = isError ? "error" : "success";
}

function parseAmount(value) {
  const trimmed = value.trim();
  if (trimmed === "") {
    return NaN;
  }
  return Number(trimmed);
}

function renderCustomerOptions(customers) {
  const selects = [udhaarPhoneSelect, paymentPhoneSelect];

  for (let s = 0; s < selects.length; s++) {
    const select = selects[s];
    const previousValue = select.value;
    select.innerHTML = "";

    if (customers.length === 0) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "No customers yet";
      select.appendChild(option);
      continue;
    }

    for (let i = 0; i < customers.length; i++) {
      const c = customers[i];
      const option = document.createElement("option");
      option.value = c.phone;
      option.textContent = c.name + " (" + c.phone + ")";
      select.appendChild(option);
    }

    if (previousValue) {
      select.value = previousValue;
    }
  }
}

function renderCustomersTable(customers) {
  customersList.innerHTML = "";

  if (customers.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No customers added yet.";
    customersList.appendChild(empty);
    return;
  }

  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  const headers = ["Name", "Phone", "Udhaar Limit (Rs)", "Current Balance (Rs)"];

  for (let i = 0; i < headers.length; i++) {
    const th = document.createElement("th");
    th.textContent = headers[i];
    headRow.appendChild(th);
  }
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  for (let i = 0; i < customers.length; i++) {
    const c = customers[i];
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = c.name;
    row.appendChild(nameCell);

    const phoneCell = document.createElement("td");
    phoneCell.textContent = c.phone;
    row.appendChild(phoneCell);

    const limitCell = document.createElement("td");
    limitCell.textContent = String(c.limit);
    row.appendChild(limitCell);

    const balanceCell = document.createElement("td");
    balanceCell.textContent = String(khata.getBalance(c.phone));
    row.appendChild(balanceCell);

    tbody.appendChild(row);
  }

  table.appendChild(tbody);
  customersList.appendChild(table);
}

function refreshUI() {
  const customers = khata.getData().customers;
  renderCustomerOptions(customers);
  renderCustomersTable(customers);
}

customerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("cust-name").value;
  const phone = document.getElementById("cust-phone").value;
  const limit = parseAmount(document.getElementById("cust-limit").value);

  const result = khata.addCustomer({ name: name, phone: phone, limit: limit });
  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }

  saveData();
  customerForm.reset();
  refreshUI();
  showMessage("Customer added.", false);
});

udhaarForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const phone = udhaarPhoneSelect.value;
  const amount = parseAmount(document.getElementById("udhaar-amount").value);
  const date = document.getElementById("udhaar-date").value || todayString();

  const result = khata.addUdhaar(phone, amount, date);
  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }

  saveData();
  document.getElementById("udhaar-amount").value = "";
  refreshUI();
  showMessage("Udhaar recorded.", false);
});

paymentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const phone = paymentPhoneSelect.value;
  const amount = parseAmount(document.getElementById("payment-amount").value);
  const date = document.getElementById("payment-date").value || todayString();

  const result = khata.addPayment(phone, amount, date);
  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }

  saveData();
  document.getElementById("payment-amount").value = "";
  refreshUI();
  showMessage("Payment recorded.", false);
});

document.getElementById("udhaar-date").value = todayString();
document.getElementById("payment-date").value = todayString();
refreshUI();
