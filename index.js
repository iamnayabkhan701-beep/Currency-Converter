const rates = {
  USD: {
    PKR: 278,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83
  },

  PKR: {
    USD: 0.0036,
    EUR: 0.0033,
    GBP: 0.0028,
    INR: 0.30
  },

  EUR: {
    USD: 1.09,
    PKR: 302,
    GBP: 0.86,
    INR: 90
  },

  GBP: {
    USD: 1.27,
    PKR: 350,
    EUR: 1.16,
    INR: 105
  },

  INR: {
    USD: 0.012,
    PKR: 3.35,
    EUR: 0.011,
    GBP: 0.0095
  }
};

function convertCurrency() {

  const amount =
    document.getElementById("amount").value;

  const from =
    document.getElementById("fromCurrency").value;

  const to =
    document.getElementById("toCurrency").value;

  if (from === to) {

    document.getElementById("result").innerHTML =
      amount + " " + from;

    return;
  }

  const rate = rates[from][to];

  const converted = amount * rate;

  document.getElementById("result").innerHTML =
    amount + " " + from + " = " +
    converted.toFixed(2) + " " + to;
}