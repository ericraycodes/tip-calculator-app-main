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
const tipSelection = document.getElementById("tip-selection");
const customTipRadio = document.getElementById("custom-tip-radio");


// ##   HELPER FUNCTIONS
const splitBill = (data) => {
    // no calculation when neither bill amount or number of people paying has valid values
    if (!data.bill || !data.split) return [0, 0];
    // sufficient valid data
    else {
        const splittedBill = data.bill / data.split;
        const splittedTipAmount = splittedBill * data.tip / 100;
        const splittedTippedBill = splittedBill + splittedTipAmount;
        return [splittedTipAmount, splittedTippedBill];
    }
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
const indicateInputInvalidity = ({id, value, validity}) => {
    /**
     * id, value: type string
     * validity: boolean
     */

    // no invalidity indication for preset tips, except for a custom tip
    if (id==="tip") return;
    
    // DOM node that will indicate invalidity in the UI
    const indicatorNode = document.getElementById(id + "-label");
        
    // when input is invalid
    if (!validity) {
        // show invalid indicator
        indicatorNode.classList.add("invalid");

        // zero input is indicated on the valid side of input
        indicatorNode.classList.remove("zero");
    }
    // when input is valid
    else if (validity) {
        // remove invalid indicator
        indicatorNode.classList.remove("invalid");

        // Inputs cannot be zero in value, except for the custom tip
        const isInputZeroValue = value!=="" && Number(value)===0;
        const isInputNotCustomTip = id!=="custom-tip-input";
        if (isInputZeroValue && isInputNotCustomTip) indicatorNode.classList.add("zero");
        else indicatorNode.classList.remove("zero");
    }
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

    // ---  INVDICATE INVALIDITY IN THE UI
    indicateInputInvalidity(input);

    // ---  SPLIT THE BILL
    const result = splitBill(DATA);

    // ---  UPDATE UI
    updateUI(result);
}
function handleChange(event) {
    // only radio buttons proceed to logic
    console.log("change:", event.target)
    const target = event.target;
    if (target.name === "tip") {
        // dummy event object, pass to runCalculator
        const dummyEventObject = {
            target: {
                id: target.name,
                value: target.value==="custom" ? customTipInput.value : target.value,
                checkValidity: function() {
                    return target.value==="custom" ? customTipInput.checkValidity() : true;
                }
            }
        };
        runCalculator(dummyEventObject);
    }
}
function handleFocus(event) {
    // radio button associated with the custom tip is selected
    customTipRadio.checked = true;

    // create a dummy event object pointing to the custom tip radio button
    // pass it to handleChange() to execute similar logic with other tip selection
    const dummyEventObject = {
        target: customTipRadio
    }
    handleChange(dummyEventObject);
}


// ##   USER INPUTS
billInput.addEventListener("input", runCalculator);
numberOfPeopleInput.addEventListener("input", runCalculator);
customTipInput.addEventListener("input", runCalculator);
tipSelection.addEventListener("change", handleChange);
customTipInput.addEventListener("focus", handleFocus);


// ##   IIFE, RUN ON PAGE LOAD
(() => {
    console.log("PAGE LOAD");
    const result = splitBill(DATA);
    updateUI(result);
}) ();