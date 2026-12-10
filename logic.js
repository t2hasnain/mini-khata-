function createKhata(savedData) {
  const customers = [];

  if (savedData && Array.isArray(savedData.customers)) {
    for (let i = 0; i < savedData.customers.length; i++) {
      const c = savedData.customers[i];
      customers.push({
        name: c.name,
        phone: c.phone,
        limit: c.limit,
        transactions: Array.isArray(c.transactions) ? c.transactions.slice() : []
      });
    }
  }

  function isWholePositiveRupees(value) {
    return typeof value === "number" && Number.isInteger(value) && value > 0;
  }

  function findCustomer(phone) {
    for (let i = 0; i < customers.length; i++) {
      if (customers[i].phone === phone) {
        return customers[i];
      }
    }
    return null;
  }

  function addCustomer(customer) {
    if (!customer || typeof customer !== "object") {
      return { ok: false, error: "Customer details are required." };
    }

    const name = typeof customer.name === "string" ? customer.name.trim() : "";
    const phone = typeof customer.phone === "string" ? customer.phone.trim() : "";
    const limit = customer.limit;

    if (!name) {
      return { ok: false, error: "Customer name is required." };
    }

    if (!phone) {
      return { ok: false, error: "Customer phone number is required." };
    }

    if (!isWholePositiveRupees(limit)) {
      return { ok: false, error: "Udhaar limit must be a whole number above 0." };
    }

    if (findCustomer(phone)) {
      return { ok: false, error: "A customer with this phone number already exists." };
    }

    customers.push({
      name: name,
      phone: phone,
      limit: limit,
      transactions: []
    });

    return { ok: true };
  }

  function addUdhaar(phone, amount, date) {
    const customer = findCustomer(phone);
    if (!customer) {
      return { ok: false, error: "Customer not found." };
    }

    if (!isWholePositiveRupees(amount)) {
      return { ok: false, error: "Amount must be a whole number above 0." };
    }

    if (getBalance(phone) + amount > customer.limit) {
      return { ok: false, error: "This udhaar would exceed the customer's limit." };
    }

    customer.transactions.push({
      type: "udhaar",
      amount: amount,
      date: date
    });

    return { ok: true };
  }

  function addPayment(phone, amount, date) {
    const customer = findCustomer(phone);
    if (!customer) {
      return { ok: false, error: "Customer not found." };
    }

    if (!isWholePositiveRupees(amount)) {
      return { ok: false, error: "Amount must be a whole number above 0." };
    }

    if (amount > getBalance(phone)) {
      return { ok: false, error: "Payment cannot be greater than the current balance." };
    }

    customer.transactions.push({
      type: "payment",
      amount: amount,
      date: date
    });

    return { ok: true };
  }

  function getBalance(phone) {
    const customer = findCustomer(phone);
    if (!customer) {
      return 0;
    }

    let balance = 0;
    for (let i = 0; i < customer.transactions.length; i++) {
      const tx = customer.transactions[i];
      if (tx.type === "udhaar") {
        balance += tx.amount;
      } else if (tx.type === "payment") {
        balance -= tx.amount;
      }
    }
    return balance;
  }

  function getData() {
    return {
      customers: customers.map(function (c) {
        return {
          name: c.name,
          phone: c.phone,
          limit: c.limit,
          transactions: c.transactions.slice()
        };
      })
    };
  }

  return {
    addCustomer: addCustomer,
    addUdhaar: addUdhaar,
    addPayment: addPayment,
    getBalance: getBalance,
    getData: getData
  };
}
