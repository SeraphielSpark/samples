const authtocurrency = document.getElementById('authtoCurrency');
const authfromcurrency = document.getElementById('authfromCurrency');
const exchangeRateResult = document.getElementById('exchangeRatenow');
const calculateBtn = document.getElementById('calculateBtn');

let exchangeRates = {}; // global cache

async function loadExchangeRates(base) {
    try {
        const url = `https://api.exchangerate-api.com/v4/latest/${base}`;

        const response = await fetch(url);
        if (!response.ok) throw new Error("Exchange rate API request failed");

        const data = await response.json();

        exchangeRates = data.rates;
        exchangeRates.base = data.base;

        console.log("Exchange rates updated:", exchangeRates);

        return exchangeRates;

    } catch (err) {
        console.error("Exchange rate load error:", err);
        throw err;
    }
}

alert('clalled')
calculateBtn.addEventListener('click', function(){
    const fromCurrency = authfromcurrency.value;
    loadExchangeRates(fromCurrency);
    setInterval(() => {
        if(exchangeRates || Object.keys(exchangeRates).length === 0){
            calculateBtn.disabled = true;
            calculateBtn.innerText = "Rates Are Loading ...";
        
        }
        console.log(Object.keys(exchangeRates))
        if(Object.keys(exchangeRates).length > 0){            
            calculateBtn.disabled = false;
            calculateBtn.innerText = "Convert Now";
            
            console.log(exchangeRates[authtocurrency.value])
            exchangeRateResult.innerText = `Conversion Rate Of ${fromCurrency} to ${authtocurrency.value} is ${exchangeRates[authtocurrency.value]}`
        }
        
    }, 100);
})
