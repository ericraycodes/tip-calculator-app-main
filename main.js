/** 
 * @APP Core Concept
 *  INPUT: USER INPUT
 *      a. bill-amount
 *      b. tip-percentage
 *      c. number-of-people-paying
 *  PROCESSING: CALCULATE
 *      a. calculate for the tip-amount for each payor
 *          - all three inputs required
 *      b. calculate for the splitted bill amount for each payor
 *          - tipped: all three inputs
 *          - not tipped: bill-amount and numer-of-people-paying is required
 *      c. nothing is calculated without either bill-amount or number-of-people paying
 *  OUTPUT: UPDATE UI
 *      - show calculation result on UI
 * 
 * 
 * @FEATURE
 *  a. Auto calculate. For browsers that retain their inputs even when page is reloaded.
 *  b. Calculate for splitted bill (with or without tip)
 *      - with all three inputs or without the tip 
 *  c. Input-invalidity indicator
 *      - when numeric inputs are invalid
 *  d. Reset calculator
 *      - DATA reverts to its initial zero values
 *      - empty inputs
 *      - previous results are removed from UI.
 * 
 * 
 * @LOGIC
 *  1.  Initial Data and initial UI:
 *      a.  Data (with zero initial values).
 *      b.  @autocalculate on page load/reload when browsers retain inputs.
 *          - check for existing inputs
 *          - store as data when valid
 *          - @indicate when invalid
 *          - @calculate attempt
 *      c. render initial UI
 *  2.  @calculate attempt for splitted bill on every input:
 *      a. ON user input, current valid inputs are stored to data-store (data update).
 *      b. Sufficient data produce results.
 *      c. Render on UI: either a placeholder '$ 0.00' or results.
 *  3.  @indicate current invalid inputs to the user
 *      a. stored as zero value in the DATA store.
 *      b. indicated in the UI for the user: Invalid or cannot be zero.
 *  4.  @reset feature when user resets
 *      a. DATA store is reverted to initial zeroes.
 *      b. empty input fields, no tip selection
 *      c. results on the UI reverts to placeholder
 *  5.  App will loop on page load or on user interaction.
 */ 


// ##   DATA STORE
const DATA = {
    bill:   0,
    tipPercentage:  0,
    split:  0,
    // splitted values per person: [tip amount, bill amount]
    splittedBill: [0, 0]
};


// ##   DOM NODES
const numericInputs = document.querySelectorAll("input[type='text']");
const outputNodes = document.querySelectorAll("output");


// ##   HELPER FUNCTIONS
const updateUI = (result) => {
    console.log("hf ---     update UI");
    result.forEach((value, i) => {
        outputNodes[i].textContent = value!==0 ? value:"0.00";
    });
}
const splitBill = (data) => {
    console.log("hf ---     split bill");

    // no calculation when neither bill amount or number of people paying has valid values
    if (!data.bill || !data.split) {
        const result = [0, 0]
        console.log("insufficient data", result)
        return result;
    }
    // sufficient valid data
    else {
        const splittedBill = data.bill / data.split;
        const splittedTipAmount = splittedBill * data.tipPercentage / 100;
        const splittedTippedBill = splittedBill + splittedTipAmount;
        // round off result to two decimal figures
        const result = [
            splittedTipAmount, 
            splittedTippedBill
        ].map(amount => Math.round(amount*100)/100);
        
        // update data
        data.splittedBill = result;
        console.log(result);
    }
}
const storeValidInputs = (id, value, validity) => {
    console.log("hf ---     store valids");

     // which store property is updated
    let property;

    switch (true) {
        case /bill/.test(id):
            property = "bill";
            break;
        case /tip/.test(id):
            property = "tipPercentage";
            break;
        case /people/.test(id):
            property = "split";
            break;
        default: break;
    }

    // update store: invalids reverts associated property to zero value
    DATA[property] = validity? Number(value) : 0;
    console.log(DATA);
};
const checkInputs = () => {
    console.log("hf ---    checking inputs");

    // check for checked tip
    const checkedTipPercentage = document.querySelector("input[type='radio']:checked");
    // when retained tip is not custom, store as valid tip %
    if (checkedTipPercentage.value !== "custom") {
        storeValidInputs(
            checkedTipPercentage.name,
            checkedTipPercentage.value,
            true
        );
    }

    // for numeric inputs
    numericInputs.forEach(node => {
        // only include <#custom-tip-input> when <#custom-tip-radio> is selected
        if (node.id==="custom-tip-input" && checkedTipPercentage.value!=="custom") return;

        // store as data
        storeValidInputs(node.id, node.value, node.checkValidity());
    });
};


// ##   RUN ON INITIAL LOAD/RELOAD
(() => {
    checkInputs();
    splitBill(DATA);
    updateUI(DATA.splittedBill);
})();