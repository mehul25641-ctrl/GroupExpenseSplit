# GroupExpenseSplit
A small offline browser tool for equal splitting of group trips, meals and shared expenses in INR.

## Use
Download the source ZIP, extract it and open **index.html**. Enter members one
per line and expenses as payer, amount on each line. Calculate and copy the
settlements. All expenses are split equally among every member; leftover paise
are assigned in member order, and suggested transfers reconcile net balances.
No payment, wallet, bank data, server or login. Does not support custom shares,
multiple currencies, reimbursements already paid or payment verification.

ગુજરાતી: ગ્રુપમાં દરેક વ્યક્તિનો ખર્ચ સરખો વહેંચો અને કોણે કોને કેટલા રૂપિયા આપવા તે ગણો.

## Tests
Node.js 20+; run `node --test`. No npm dependencies.
Submit bugs using synthetic examples; do not share private financial data.
MIT license.
