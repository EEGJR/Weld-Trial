// node --test tests/energy.test.js   (checks weld energy E=(k*I*U*60)/V against real card values)
const t=require('node:test'),a=require('node:assert'),c=require('../docs/cards.json');
for(const x of c.cases)t.test(x.name,()=>{a.strictEqual(Math.floor(x.k*x.I*x.U*60/x.V),x.energy)});
