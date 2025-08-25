const URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/';

const dropdown= document.querySelectorAll('.dropdown select');
const btn = document.querySelector('#btn');
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for (select of dropdown){
   for(currCode in countryList){
    let newOption = document.createElement("option");
    newOption.innerText = currCode;

    if(select.name==="from" && currCode==="USD"){
        newOption.selected = "selected";
    }else if(select.name==="to" && currCode==="PKR"){
        newOption.selected = "selected";
    }

    select.append(newOption)
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    })

}

const updateFlag = (element)=>{
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector('img');
    img.src = newSrc;
}
     

btn.addEventListener('click',async(evt)=>{
    evt.preventDefault();
    let amount = document.querySelector('#amount');
    let amountValue = amount.value;
    if(amountValue ===""|| amountValue<1){
        amountValue =1;
        amount.value = '1';
    }
   const finalURL = `${URL}${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(finalURL);
    let data = await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    console.log(rate);

    let finalAmount = amountValue * rate;
    msg.innerText = `${amountValue} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`
}); 