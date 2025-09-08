// Country codes
const country_code = {
    "USD": "US",
    "GBP": "GB",
    "SOS": "SO",
    "INR": "IN",
    "PKR": "PK",
    "AED": "AE",
    "KES": "KE",
    "TRY": "TR",  // Turkish Lira
    "SAR": "SA",  // Saudi Riyal
    "QAR": "QA"   // Qatari Riyal
};

// Exchange rates 
const exchangeRates = {
    "USD": { "SOS": 27, "EUR": 0.92, "GBP": 0.78, "INR": 84, "PKR": 278, "AED": 3.67, "KES": 129, "TRY": 33, "SAR": 3.75, "QAR": 3.64 },
    "SOS": { "USD": 1/27, "EUR": 0.034, "GBP": 0.029, "INR": 3.1, "PKR": 10.2, "AED": 0.136, "KES": 4.8, "TRY": 0.81, "SAR": 0.27, "QAR": 0.27 },
    "GBP": { "USD": 1.28, "SOS": 34, "EUR": 1.17, "INR": 106, "PKR": 350, "AED": 4.65, "KES": 162, "TRY": 41.5, "SAR": 4.95, "QAR": 4.79 },
    "INR": { "USD": 0.012, "SOS": 0.32, "EUR": 0.011, "GBP": 0.009, "PKR": 3.3, "AED": 0.043, "KES": 1.53, "TRY": 0.39, "SAR": 0.044, "QAR": 0.043 },
    "PKR": { "USD": 0.0036, "SOS": 0.098, "EUR": 0.0034, "GBP": 0.0029, "INR": 0.30, "AED": 0.012, "KES": 0.46, "TRY": 0.0095, "SAR": 0.0037, "QAR": 0.0036 },
    "AED": { "USD": 0.27, "SOS": 7.35, "EUR": 0.25, "GBP": 0.21, "INR": 23, "PKR": 82, "KES": 35, "TRY": 2.9, "SAR": 0.98, "QAR": 0.97 },
    "KES": { "USD": 0.0077, "SOS": 0.21, "EUR": 0.0071, "GBP": 0.0062, "INR": 0.65, "PKR": 2.2, "AED": 0.029, "TRY": 0.24, "SAR": 0.028, "QAR": 0.027 },
    "TRY": { "USD": 0.030, "SOS": 0.81, "EUR": 0.028, "GBP": 0.024, "INR": 2.55, "PKR": 86, "AED": 0.11, "KES": 4.2, "SAR": 0.11, "QAR": 0.11 },
    "SAR": { "USD": 0.27, "SOS": 7.29, "EUR": 0.25, "GBP": 0.21, "INR": 22.5, "PKR": 80, "AED": 0.98, "KES": 36, "TRY": 8.8, "QAR": 1.03 },
    "QAR": { "USD": 0.27, "SOS": 7.23, "EUR": 0.25, "GBP": 0.21, "INR": 22.3, "PKR": 79, "AED": 0.97, "KES": 35.5, "TRY": 9, "SAR": 1.03 }
};



const dropList = document.querySelectorAll("select");
const fromCurrency = dropList[0];
const toCurrency = dropList[1];
const getButton = document.querySelector("form button");
const amountInput = document.querySelector(".amount input");
const exchangeTxt = document.querySelector(".exchange-rate");
const swapIcon = document.querySelector(".icon i");


for (let i = 0; i < dropList.length; i++) {
    for (let code in country_code) {
        let selected;
        if (i === 0 && code === "USD") selected = "selected";
        else if (i === 1 && code === "SOS") selected = "selected";
        else selected = "";

        let optionTag = `<option value="${code}" ${selected}>${code}</option>`;
         dropList[i].innerHTML += optionTag;
    }

    dropList[i].addEventListener("change", e => {
        loadFlag(e.target);
    });
}

// Load flag function
function loadFlag(element) {
    let code = element.value;
    let country = country_code[code];
    let imgTag = element.parentElement.querySelector("img");
    imgTag.src = `https://flagsapi.com/${country}/flat/64.png`;
}


function getExchangeRate() {
    let amountVal = amountInput.value || 1;
    let fromVal = fromCurrency.value;
    let toVal = toCurrency.value;

    if (exchangeRates[fromVal] && exchangeRates[fromVal][toVal]) {
        let rate = exchangeRates[fromVal][toVal];
        let total = (amountVal * rate).toFixed(2);
        exchangeTxt.innerText = `${amountVal} ${fromVal} = ${total} ${toVal}`;
    } else {
        exchangeTxt.innerText = "Rate not available!";
    }
}

// Swap
swapIcon.addEventListener("click", () => {
    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    loadFlag(fromCurrency);
    loadFlag(toCurrency);
    getExchangeRate();
});

// Button click
getButton.addEventListener("click", e => {
    e.preventDefault();
    getExchangeRate();
});

// Load default
window.addEventListener("load", () => {
    getExchangeRate();
});




