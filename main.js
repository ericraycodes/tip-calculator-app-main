/** MAIN LOGIC
 * 
 * @INPUT
 *  Bill amount: type string, numeric/decimal characters
 *  Tip percentage: Six radio button selection
 *      - Five preset selection, type string, whole numbers
 *      - One 'custom-input' selection, type string, numeric/decimal characters
 *  Number of people: type string, whole numbers
 * 
 * @PROCESSING
 *  1. Calculate - split the bill
 *      - collect user input when valid as stored data
 *      - calculate when there is sufficient data (bill & numper of people paying)
 *      - calculation will recycle when there is new or updated valid input
 *  2. Show calculation in the UI
 *      - revert to placeholder '$ 0.00' in the UI when app cannot calculate
 * 
 * @OUTPUT
 *  Calculation result: divided per person, from sufficient inputs
 *      - Tip amount: when there is a tip input
 *      - Payment: splitted bill plus the tip
 *  UI: Reflect the two results of calculation
 */


// ##   DATA STORE
const DATA = {
    bill:   0,
    tip:    0,
    split:  0
};


// ##   DOM NODES
const tipAmountPerPersonOutput = document.getElementById("tip-amount-per-person-output");
const totalAmountPerPersonOutput = document.getElementById("total-amount-per-person-output");
const billInput = document.getElementById("bill-input");
const numberOfPeopleInput = document.getElementById("number-of-people-input");
const customTipInput = document.getElementById("custom-tip-input");


// ##   HELPER FUNCTIONS
const splitBill = (data) => {
    // no calculation when neither bill amount or number of people paying has valid values
    if (!data.bill || !data.split) return [0, 0];
};
const updateUI = (result) => {
    [tipAmountPerPersonOutput, totalAmountPerPersonOutput].forEach(
        (node, i) => {
            node.textContent = result[i]===0 ? "0.00" : result[i];
        }
    );
};
const storeValidInput = ({id, value, validity}) => {
    // which store property is updated
    let property;
    switch (true) {
        case /bill/.test(id):
            property = "bill";
            break;
        case /tip/.test(id):
            property = "tip";
            break;
        case /people/.test(id):
            property = "split";
            break;
        default: break;
    }

    // update store
    DATA[property] = validity ? Number(value): 0;
    console.log("update store:", DATA);
};


// ##   MAIN LOGIC
function runCalculator(event) {
    console.log("<<<    CALCULATOR     >>>");

    // collect input
    const input = {
        id: event.target.id,
        value: event.target.value,
        validity: event.target.checkValidity()
    };
    console.log("input:", input);

    // ---  STORE VALID DATA
    storeValidInput(input);

    // ---  SPLIT THE BILL
    const result = splitBill(DATA);

    // ---  UPDATE UI
    updateUI(result);
}


// ##   USER INPUTS
billInput.addEventListener("input", runCalculator);
numberOfPeopleInput.addEventListener("input", runCalculator);
customTipInput.addEventListener("input", runCalculator);


// ##   IIFE, RUN ON PAGE LOAD
(() => {
    console.log("PAGE LOAD");
    const result = splitBill(DATA);
    updateUI(result);
}) ();