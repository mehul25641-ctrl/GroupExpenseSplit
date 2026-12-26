const test=require("node:test"),assert=require("node:assert/strict"),{splitExpenses,toPaise}=require("./core");
test("exact paise",()=>assert.equal(toPaise("1.05"),105));
test("equal settlements",()=>assert.deepEqual(splitExpenses(["A","B","C"],[{payer:"A",amount:1200},{payer:"B",amount:450}]).transfers,[{from:"B",to:"A",amount:10000},{from:"C",to:"A",amount:55000}]));
test("rounding",()=>{const r=splitExpenses(["A","B","C"],[{payer:"A",amount:"0.01"}]);assert.equal(r.balances.reduce((s,x)=>s+x.share,0),1);assert.equal(r.transfers.length,0);});
test("unknown payer",()=>assert.throws(()=>splitExpenses(["A","B"],[{payer:"C",amount:10}])));
test("duplicate names and bad amounts",()=>{assert.throws(()=>splitExpenses(["A","A"],[]));assert.throws(()=>toPaise("1.001"));assert.throws(()=>toPaise("-1"));});
test("balanced totals",()=>{const r=splitExpenses(["A","B","C"],[{payer:"B",amount:"16.75"}]);assert.equal(r.balances.reduce((s,x)=>s+x.balance,0),0);assert.equal(r.transfers.reduce((s,x)=>s+x.amount,0),1117);});
