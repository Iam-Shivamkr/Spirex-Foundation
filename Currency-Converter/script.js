
// ==========================================
// CURRENCY FLOW - SMART CONVERTER
// ==========================================

const API_URL = "https://api.frankfurter.dev/v1";


// ==========================================
// HTML ELEMENTS
// ==========================================

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const amountInput = document.getElementById("amount");
const result = document.getElementById("result");

const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");

const fromSymbol = document.getElementById("fromSymbol");
const toSymbol = document.getElementById("toSymbol");

const swapBtn = document.getElementById("swapBtn");
const convertBtn = document.getElementById("convertBtn");

const buttonText = document.getElementById("buttonText");
const rateText = document.getElementById("rateText");
const updatedText = document.getElementById("updatedText");
const errorMessage = document.getElementById("errorMessage");


// ==========================================
// APPLICATION STATE
// ==========================================

let currencies = {};
let requestId = 0;
let debounceTimer;


// ==========================================
// CURRENCY FLAGS
// ==========================================

const flags = {
    USD: "🇺🇸",
    INR: "🇮🇳",
    EUR: "🇪🇺",
    GBP: "🇬🇧",
    JPY: "🇯🇵",
    AUD: "🇦🇺",
    CAD: "🇨🇦",
    CHF: "🇨🇭",
    CNY: "🇨🇳",
    SGD: "🇸🇬",
    AED: "🇦🇪",
    NZD: "🇳🇿",
    BRL: "🇧🇷",
    KRW: "🇰🇷",
    ZAR: "🇿🇦",
    THB: "🇹🇭",
    MXN: "🇲🇽",
    SEK: "🇸🇪",
    NOK: "🇳🇴",
    DKK: "🇩🇰",
    HKD: "🇭🇰",
    TRY: "🇹🇷",
    IDR: "🇮🇩",
    SAR: "🇸🇦",
    PHP: "🇵🇭",
    PLN: "🇵🇱",
    MYR: "🇲🇾",
    VND: "🇻🇳",
    BDT: "🇧🇩",
    PKR: "🇵🇰"
};


// ==========================================
// NUMBER FORMATTING
// ==========================================

function formatAmount(value, maximumDigits = 2) {

    return new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: maximumDigits
    }).format(value);

}


// ==========================================
// GET CURRENCY SYMBOL
// ==========================================

function getSymbol(currency) {

    try {

        const parts = new Intl.NumberFormat("en", {
            style: "currency",
            currency: currency
        }).formatToParts(1);

        return parts.find(part =>
            part.type === "currency"
        )?.value || currency;

    } catch (error) {

        return currency;

    }

}


// ==========================================
// LOAD AVAILABLE CURRENCIES
// ==========================================

async function loadCurrencies() {

    try {

        buttonText.textContent = "Loading currencies...";

        updatedText.textContent =
            "Connecting to exchange service...";

        const response = await fetch(
            `${API_URL}/currencies`
        );

        if (!response.ok) {

            throw new Error(
                "Unable to fetch currency list."
            );

        }

        currencies = await response.json();

        if (
            !currencies ||
            typeof currencies !== "object" ||
            !Object.keys(currencies).length
        ) {

            throw new Error("Invalid currency data.");

        }

        // Clear placeholder options
        fromCurrency.innerHTML = "";
        toCurrency.innerHTML = "";

        // Sort currency names alphabetically
        const currencyEntries = Object.entries(currencies)
            .sort(([codeA], [codeB]) =>
                codeA.localeCompare(codeB)
            );

        // Create dropdown options
        currencyEntries.forEach(([code, name]) => {

            const optionFrom = document.createElement("option");
            const optionTo = document.createElement("option");

            optionFrom.value = code;
            optionTo.value = code;

            optionFrom.textContent = `${code} - ${name}`;
            optionTo.textContent = `${code} - ${name}`;

            fromCurrency.appendChild(optionFrom);
            toCurrency.appendChild(optionTo);

        });

        // Default currencies
        fromCurrency.value = "USD";
        toCurrency.value = "INR";

        // Enable converter
        convertBtn.disabled = false;

        updateCurrencyDetails();

        // Initial conversion
        await convertCurrency();

    } catch (error) {

        console.error("Loading error:", error);

        showError(
            "Unable to load currencies. Please check your internet connection and refresh the page."
        );

        buttonText.textContent = "Service unavailable";

        updatedText.textContent =
            "Could not connect to exchange service.";

        convertBtn.disabled = true;

    }

}


// ==========================================
// UPDATE FLAGS AND SYMBOLS
// ==========================================

function updateCurrencyDetails() {

    const from = fromCurrency.value;
    const to = toCurrency.value;

    fromFlag.textContent = flags[from] || "🌐";
    toFlag.textContent = flags[to] || "🌐";

    fromSymbol.textContent = getSymbol(from);
    toSymbol.textContent = getSymbol(to);

    updatePopularButtons();

}


// ==========================================
// UPDATE POPULAR CURRENCY BUTTONS
// ==========================================

function updatePopularButtons() {

    document.querySelectorAll(
        ".popular-list button"
    ).forEach(button => {

        const isActive =
            button.dataset.currency === toCurrency.value;

        button.classList.toggle("active", isActive);

        if (isActive) {
            button.setAttribute("aria-pressed", "true");
        } else {
            button.setAttribute("aria-pressed", "false");
        }

    });

}


// ==========================================
// ERROR MESSAGE
// ==========================================

function showError(message) {

    errorMessage.textContent = message;

}


// ==========================================
// CURRENCY CONVERSION
// ==========================================

async function convertCurrency() {

    // Identify latest request
    const currentRequest = ++requestId;

    const amount = Number(amountInput.value);

    const from = fromCurrency.value;
    const to = toCurrency.value;

    // Clear old error
    showError("");

    // Validate amount
    if (
        amountInput.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {

        result.textContent = "—";

        rateText.textContent =
            "Enter an amount greater than zero.";

        updatedText.textContent =
            "Waiting for a valid amount.";

        buttonText.textContent = "Convert Currency";

        convertBtn.disabled = false;

        return;

    }

    // Validate selected currencies
    if (!currencies[from] || !currencies[to]) {

        result.textContent = "—";

        showError("Please select valid currencies.");

        convertBtn.disabled = false;

        return;

    }

    // Same currency calculation
    if (from === to) {

        result.textContent = formatAmount(amount);

        rateText.textContent = `1 ${from} = 1 ${to}`;

        updatedText.textContent =
            "No currency exchange required.";

        buttonText.textContent = "Convert Currency";

        convertBtn.disabled = false;

        return;

    }

    // Loading state
    convertBtn.disabled = true;

    buttonText.textContent = "Converting...";

    rateText.textContent = "Fetching exchange rate...";

    updatedText.textContent = "Please wait...";

    try {

        // API request
        const url =
            `${API_URL}/latest?base=${encodeURIComponent(from)}` +
            `&symbols=${encodeURIComponent(to)}`;

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error(
                "Exchange rate request failed."
            );

        }

        const data = await response.json();

        // Ignore older requests
        if (currentRequest !== requestId) {
            return;
        }

        const exchangeRate = data.rates?.[to];

        if (
            typeof exchangeRate !== "number" ||
            !Number.isFinite(exchangeRate) ||
            exchangeRate <= 0
        ) {

            throw new Error(
                "Invalid exchange rate received."
            );

        }

        // Calculate converted amount
        const convertedAmount = amount * exchangeRate;

        if (!Number.isFinite(convertedAmount)) {

            throw new Error("Amount is too large to convert.");

        }

        // Display converted result
        result.textContent =
            formatAmount(convertedAmount);

        // Display exchange rate
        const formattedRate =
            formatAmount(exchangeRate, 4);

        rateText.textContent =
            `1 ${from} = ${getSymbol(to)} ${formattedRate}`;

        // Display rate publication date
        updatedText.textContent =
            `Rate date: ${data.date} · Frankfurter`;

    } catch (error) {

        if (currentRequest !== requestId) {
            return;
        }

        console.error("Conversion error:", error);

        result.textContent = "—";

        rateText.textContent =
            "Exchange rate unavailable.";

        updatedText.textContent =
            "Please try again.";

        showError(
            "We couldn't complete your conversion. Please check your internet connection and try again."
        );

    } finally {

        // Update button only for latest request
        if (currentRequest === requestId) {

            convertBtn.disabled = false;

            buttonText.textContent =
                "Convert Currency";

        }

    }

}


// ==========================================
// AUTOMATIC CONVERSION
// ==========================================

function scheduleConversion() {

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {

        convertCurrency();

    }, 400);

}


// ==========================================
// SWAP CURRENCIES
// ==========================================

swapBtn.addEventListener("click", () => {

    const previousFrom = fromCurrency.value;

    fromCurrency.value = toCurrency.value;

    toCurrency.value = previousFrom;

    updateCurrencyDetails();

    convertCurrency();

});


// ==========================================
// SOURCE CURRENCY CHANGE
// ==========================================

fromCurrency.addEventListener("change", () => {

    clearTimeout(debounceTimer);

    updateCurrencyDetails();

    convertCurrency();

});


// ==========================================
// TARGET CURRENCY CHANGE
// ==========================================

toCurrency.addEventListener("change", () => {

    clearTimeout(debounceTimer);

    updateCurrencyDetails();

    convertCurrency();

});


// ==========================================
// AMOUNT INPUT
// ==========================================

amountInput.addEventListener("input", () => {

    scheduleConversion();

});


// ==========================================
// CONVERT BUTTON
// ==========================================

convertBtn.addEventListener("click", () => {

    clearTimeout(debounceTimer);

    convertCurrency();

});


// ==========================================
// POPULAR CURRENCY SHORTCUTS
// ==========================================

document.querySelectorAll(
    ".popular-list button"
).forEach(button => {

    button.addEventListener("click", () => {

        const selectedCurrency =
            button.dataset.currency;

        if (!currencies[selectedCurrency]) {
            return;
        }

        clearTimeout(debounceTimer);

        toCurrency.value = selectedCurrency;

        updateCurrencyDetails();

        convertCurrency();

    });

});


// ==========================================
// INITIALIZE APPLICATION
// ==========================================

loadCurrencies();
