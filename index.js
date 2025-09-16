const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");
const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolsCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateButton");
const allCheckBox = document.querySelectorAll("input[type=checkbox]");
let symbols = "!@#$%^&*()-_+=[]{}\\|;:'\",<.>/?`~";


let password = "";
let passwordLength = 10;
let checkCount = 0;
// set strength circle color to grey by Default
setIndicator("#ccc");


handleSlider();

// set password Length
function handleSlider(){
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
    const min = inputSlider.min;
    const max = inputSlider.max;
    inputSlider.style.backgroundSize = ((passwordLength - min)*100/(max-min)) + "% 100%";
}
inputSlider.addEventListener("input", (e) => {
    passwordLength = e.target.value;
    handleSlider();
});

// set indicator
function setIndicator(color){
    indicator.style.backgroundColor = color;
    indicator.style.boxShadow = `0px 0px 12px 1px ${color}`;
}

// random interger function
function getRndInteger(min, max){
    return Math.floor(Math.random() * (max - min)) + min;
}

// generate random number
function generateRandomNumber(){
    return getRndInteger(0,9);
}

// generate random lowercase
function generateLowerCase(){
    return String.fromCharCode(getRndInteger(97,123));
}

// generate random uppercase
function generateUpperCase(){
    return String.fromCharCode(getRndInteger(65, 91));
}

// generate random symbol
function generateSymbol(){
    return symbols.charAt(getRndInteger(0,symbols.length));
}

// calculate strength of password
function calStrength(){
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;

    if(uppercaseCheck.checked) hasUpper = true;
    if(lowercaseCheck.checked) hasLower = true;
    if(numbersCheck.checked) hasNum = true;
    if(symbolsCheck.checked) hasSym = true;

    if(hasLower && hasUpper && hasNum && hasSym && parseInt(lengthDisplay.innerText) >= 8){
        setIndicator("#0f0");
    } else if((hasLower || hasUpper) && (hasNum || hasSym) && parseInt(lengthDisplay.innerText) >= 6){
        setIndicator("#ff0");
    } else {
        setIndicator("#f00");
    }
}

// copy password to clipboard
async function copyContent(){
    try {
        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.textContent = 'Copied';
    } catch(e){
        console.log('Failed to copy text: ', e);
    }
    // to make copy wala span visible
    copyMsg.classList.add("active");

    setTimeout(() => copyMsg.classList.remove("active"), 2000);
}

// handle checkbox change
function handleCheckBoxChange(){
    checkCount = 0;
    allCheckBox.forEach((checkbox) => {
        if(checkbox.checked){
            checkCount++;
        }
    });

    // special condition
    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider();
    }
}

// checkbox event listener
allCheckBox.forEach((checkbox) => {
    checkbox.addEventListener('change', handleCheckBoxChange);
});

// copy button event listener
copyBtn.addEventListener('click', () => {
    if(passwordDisplay.value){
        copyContent();
    }
});

generateBtn.addEventListener('click', () => {
    // none of the checkbox are selected
    if(checkCount <= 0) return;

    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider();
    }

    // let's start the journey to find new password
    
    // remove old password to create new password
    password = "";

    // let's put all the required mentioned by checkboxes
    console.log('Starting the journey');

    let funcArr = [];

    if(uppercaseCheck.checked) {
        funcArr.push(generateUpperCase);
    }

    if(lowercaseCheck.checked) {
        funcArr.push(generateLowerCase);
    }

    if(numbersCheck.checked) {
        funcArr.push(generateRandomNumber);
    }

    if(symbolsCheck.checked) {
        funcArr.push(generateSymbol);
    }

    // compulsory addition
    for(let i = 0; i < funcArr.length; i++){
        password += funcArr[i]();
    }
    console.log('compulsory addition done');

    // remaining addition
    for(let i = 0; i < passwordLength - funcArr.length; i++){
        let randIndex = getRndInteger(0, funcArr.length);
        password += funcArr[randIndex]();
    }
    console.log('remaining addition done');

    // shuffle the password
    password = shufflePassword(Array.from(password));
    console.log('shuffling done');

    // show in UI
    passwordDisplay.value = password;
    console.log('UI addition done');
    // calculate strength
    calStrength();
    console.log('strength calculation done');
});

function shufflePassword(shufflePassword){
    // Fisher Yates Method
    for(let i = shufflePassword.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = shufflePassword[i];
        shufflePassword[i] = shufflePassword[j];
        shufflePassword[j] = temp;
    }

    let str = "";
    shufflePassword.forEach((el) => (str += el));
    return str;
}