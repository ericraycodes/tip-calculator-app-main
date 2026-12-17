/** 
 * @APP
 *  INPUT: USER INPUT
 *      - bill-amount
 *      - tip-percentage
 *      - number-of-people-paying
 *  PROCESSING: CALCULATE
 *      - calculate for the tip-amount for each payor
 *      - calculate for the splitted tipped-bill amount for each payor
 *      - bill can be splitted even without tip
 *      - nothing is calculated without either bill-amount or number-of-people paying
 *  OUTPUT: UPDATE UI
 *      - show calculation result on UI
 * 
 * 
 * @FEATURE
 *  - input validation
 *  - input-invalidity indicator (UI)
 * 
 * 
 * @LOGIC
 *  1.  Data. Data source (with initial values).
 *  2.  Initial UI.
 *  3.  User-inputs are validated.
 *  4.  Valid inputs are stored to data-store (data update).
 *  5.  Process data from updated data-store for calculation.
 *  6.  Successful calculation updates UI.
 *  7.  Recycle loop.
 */


// ##   DATA STORE
const DATA = {
    bill:   0,
    tip:    0,
    split:  0,
};


// ##   DOM NODES
const outputNodes = document.querySelectorAll("output");
const numericInputs = document.querySelectorAll("input[type='text']");
console.log("numeric inputs:", numericInputs);


// ##   HELPER FUNCTIONS
function splitBill(data) {
    console.log("split bill");
    // no calculation when neither bill amount or number of people paying has valid values
    if (!data.bill || !data.split) {
        const result = [0, 0]
        console.log("insufficient data", result)
        return result;
    }
    // sufficient valid data
    else {
        const splittedBill = data.bill / data.split;
        const splittedTipAmount = splittedBill * data.tip / 100;
        const splittedTippedBill = splittedBill + splittedTipAmount;
        // round off result to two decimal figures
        const result = [
            splittedTipAmount, 
            splittedTippedBill
        ].map(amount => Math.round(amount*100)/100);
        console.log(result);
        return result; 
    }
}
function updateUI(result) {
    console.log("update UI");
    result.forEach((value, i) => {
        outputNodes[i].textContent = value!==0 ? value:"0.00";
    });
}
function calculateData() {
    const result = splitBill(DATA);
    updateUI(result);
}
function storeValidInput(id, value, validity) {
    // which store property is updated
    let property;

    switch (true) {
        case /bill/.test(id):
            property = "bill";
            break;
        case /people/.test(id):
            property = "split";
            break;
        default: break;
    }

    // update store: invalids reverts associated property to zero value
    DATA[property] = validity? Number(value) : 0;
    console.log("store input:", DATA);
}


// ##   EVENT HANDLERS
function handleInput(event) {
    console.log("handle input", event.target);

    // input details
    const id = event.target.id;
    const value = event.target.value;
    const validity = event.target.checkValidity();

    // custom input is on the tip selection logic
    if (id === "custom-tip-input") return;

    // store to data store when valid
    storeValidInput(id, value, validity);

    // calculate
    calculateData();
}


// ##   INITIAL UI
(() => {
    console.log("---    initial UI");
    calculateData();
})();


// ##   USER EVENTS
numericInputs.forEach(node => {
    node.addEventListener("input", handleInput);
});