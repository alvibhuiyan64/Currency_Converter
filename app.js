const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const flipArrow = document.querySelector("i");
const btnGet = document.querySelector("form .btn-get");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const amount = document.querySelector(".amount input");
const resultMsg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    select.append(newOption);

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "BDT") {
      newOption.selected = "selected";
    }
  }
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateExchangeRate = async () => {
  let amoVal = amount.value;
  if (amoVal === "" || amoVal < 1) {
    amoVal = 1;
    amount.value = "1";
  }
  console.log(amoVal);
  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
  let res = await fetch(URL);
  let data = await res.json();
  let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
  console.log("bdt:", rate);
  let finalAmount = amoVal * rate;
  console.log(finalAmount);
  resultMsg.innerText = `${amoVal}${fromCurr.value} = ${finalAmount}${toCurr.value}`;
};

const updateFlag = (element) => {
  console.log(element.value);
  let currCode = element.value;
  let countryCode = countryList[currCode];
  console.log(countryCode);
  let newImgSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newImgSrc;
};

btnGet.addEventListener("click", () => {
  console.log("api_call....");
  updateExchangeRate();
});
