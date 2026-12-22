import assert from "node:assert/strict";
const base="http://127.0.0.1:8799";
const endpoint=base+"/api/request-service/";
const r=await fetch(endpoint,{method:"POST",headers:{Accept:"application/json",Origin:base},body:new FormData()});
assert.equal(r.status,410);
assert.equal((await r.json()).ok,false);
console.log("PASS: retired form endpoint does not accept submissions.");
