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