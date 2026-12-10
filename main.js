/** MAIN LOGIC
 * 
 * @FEATURE Calculate - split the bill
 *      @input
 *          3 numeric/decimal characters, type string
 *      @processing
 *          - collect every user input when valid as stored data
 *          - calculate when there is sufficient data (bill & numper of people paying)
 *          - show result on UI, otherwise show placeholder '$ 0.00'
 *          - this protocol will recycle every user input or change of
 *      @output
 *          Calculation result: divided per person, from sufficient inputs
 *          - Tip amount: when there is a tip input
 *          - Payment: splitted bill plus the tip *  2. Show the user indicator of input-invalidity
 * 
 * @FEATURE Input-invalidity indicator on the UI
 *      @processing
 *          - check every user-input for invalidity
 *      @output
 *          show indicator on the UI associated with the invalid input, remove otherwise
 */


// ##   DOM NODES
const numericInputs = document.querySelectorAll("input[type='text']");
console.log("numeric inputs:", numericInputs);
const tipSelection = document.getElementById("tip-selection");
const customTipRadio = document.getElementById("custom-tip-radio");


// ##   HANDLERS
function runCalculator() {
    console.log(">>>    CALCULATOR");
}


// ##   USER INPUTS
numericInputs.forEach(node => {
    node.addEventListener("input", () => console.log("listening", node));
    if (node.id === "custom-tip-input") {
        console.log("custom?", node);
        node.addEventListener("focus", (e) => {
            console.log("focused:", e.target);
            // change in tip selection to the associated custom-tip radio-button
            customTipRadio.checked = true;
            console.log("change", customTipRadio, customTipRadio.checked);
        });
    }
});
tipSelection.addEventListener("change", (e) => console.log("change", e.target, e.target.checked));