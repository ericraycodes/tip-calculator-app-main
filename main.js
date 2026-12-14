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
}