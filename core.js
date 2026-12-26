(function (root) {
  "use strict";
  function toPaise(value) {
    const s=String(value).trim();
    if(!/^\d{1,9}(\.\d{1,2})?$/.test(s)) throw new Error("Use a positive amount with up to two decimals");
    const [whole, cents=""]=s.split(".");
    const n=Number(whole)*100+Number(cents.padEnd(2,"0"));
    if(n<=0) throw new Error("Amount must be greater than zero");
    return n;
  }
  function splitExpenses(names, expenses) {
    names=names.map(n=>String(n).trim());
    if(names.length<2 || names.length>100 || names.some(n=>!n) || new Set(names).size!==names.length) throw new Error("Enter 2–100 unique member names");
    const paid=new Map(names.map(n=>[n,0]));
    let total=0;
    for(const item of expenses) {
      if(!paid.has(item.payer)) throw new Error("Unknown payer: "+item.payer);
      const amount=toPaise(item.amount);
      total+=amount;
      if(!Number.isSafeInteger(total)) throw new Error("Total exceeds safe limit");
      paid.set(item.payer,paid.get(item.payer)+amount);
    }
    const base=Math.floor(total/names.length), remainder=total%names.length;
    const balances=names.map((name,i)=>({name, paid:paid.get(name), share:base+(i<remainder?1:0), balance:paid.get(name)-base-(i<remainder?1:0)}));
    const debtors=balances.filter(x=>x.balance<0).map(x=>({name:x.name,left:-x.balance}));
    const creditors=balances.filter(x=>x.balance>0).map(x=>({name:x.name,left:x.balance}));
    const transfers=[];let i=0,j=0;
    while(i<debtors.length && j<creditors.length) {
      const d=debtors[i],c=creditors[j],amount=Math.min(d.left,c.left);
      transfers.push({from:d.name,to:c.name,amount});
      d.left-=amount;c.left-=amount;if(!d.left)i++;if(!c.left)j++;
    }
    return {total,balances,transfers};
  }
  const api={toPaise,splitExpenses};
  if(typeof module!=="undefined" && module.exports) module.exports=api;
  else root.GroupExpenseSplit=api;
})(typeof window!=="undefined"?window:this);
