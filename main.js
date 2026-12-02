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
 *  1. User inputs are collected.
 *  2. Only valid inputs are stored for calculation.
 *  3. Invalid inputs are indicated invalid in the UI.
 *  4. Calculation is simultaneous with user input.
 *      Results are given only with sufficient inputs.
 *  5. Results or updated results are shown in the UI.
 *      There is a '$ 0.00' placeholder on the UI
 *      when there is no calculation results.
 * 
 * @OUTPUT
 *  Calculation result: divided per person, from sufficient inputs
 *      - Tip amount: when there is a tip input
 *      - Payment: splitted bill plus the tip
 *  UI: Reflect the two results of calculation
 */


// ##   INPUT STORE
const STORE = {
    bill:   0,    // bill amount
    tip:    0,    // tip percentage
    split:  0     // number of people paying
};


// ##   DOM NODES
const billInput = document.getElementById("bill-input");
const numberOfPeopleInput = document.getElementById("number-of-people-input");
const customTipInput = document.getElementById("custom-tip-input");


// ##   HELPER FUNCTIONS
const storeValidInput = (id, value, validity) => {
    /**
     * id, value: type string
     * validity: boolean
     */

    // see which store property the input belongs
    let storeProperty;
    switch (true) {
        case /bill/.test(id):
            storeProperty = "bill";
            break;
        case /tip/.test(id):
            storeProperty = "tip";
            break;
        case /people/.test(id):
            storeProperty = "split";
            break;
        default: break;
    }

    // update store when valid; or revert to zero otherwise
    STORE[storeProperty] = validity ? Number(value): 0;
    console.log("STORE:", STORE);
};
const indicateInputValidity = (id, value, validity) => {
    /**
     * id, value: type string
     * validity: boolean
     */

    // DOM node that will indicate validity in the UI
    const indicatorNode = document.getElementById(id + "-label");
        
    // when input is invalid, add indicator
    if (!validity) {
        indicatorNode.classList.add("invalid");
        // zero input is still on the valid side on input
        indicatorNode.classList.remove("zero");
    }
    // when input is valid
    else if (validity) {
        // remove invalid indicator
        indicatorNode.classList.remove("invalid");

        // Though valid, input cannot be zero
        // Indicate for not-empty input but is still zero in value
        // Custom tip can be zero, will not be indicated for a value of zero input
        const isInputNotEmptyButZero = value!=="" && Number(value)===0;
        const isInputCustomTip = id==="custom-tip-input";
        if (isInputNotEmptyButZero && !isInputCustomTip) indicatorNode.classList.add("zero");
        else indicatorNode.classList.remove("zero");
    }
};


// ##   EVENT HANDLERS
function handleInput(event) {
    // ---  COLLECT INPUT
    const id = event.target.id;
    const value = event.target.value;
    const validity = event.target.checkValidity();
    console.log("input:", id, value, validity);

    // ---  STORE VALID INPUT
    storeValidInput(id, value, validity);

    // ---  INDICATE INPUT VALIDITY IN THE UI
    indicateInputValidity(id, value, validity);
}


// ##   USER EVENTS
billInput.addEventListener("input", handleInput);
numberOfPeopleInput.addEventListener("input", handleInput);
customTipInput.addEventListener("input", handleInput);