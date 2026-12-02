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
    bill:   "0",    // bill amount
    tip:    "0",    // tip percentage
    split:  "0"     // number of people paying
};


// ##   DOM NODES
const billInput = document.getElementById("bill-input");


// ##   EVENT HANDLERS
function handleInput(event) {
    // ---  COLLECT INPUT
    const id = event.target.id;
    const value = event.target.value;
    const validity = event.target.checkValidity();
    console.log("input:", id, value, validity);
}


// ##   USER EVENTS
billInput.addEventListener("input", handleInput);