import assert from "node:assert/strict";
import {origin,changes} from "./search-manifest.mjs";
const a=origin+"/",b=origin+"/en/",c=origin+"/layanan/kulkas/";
const previous={[a]:"a",[b]:"b"};
assert.deepEqual(changes(previous,previous),[]);
assert.deepEqual(changes(previous,{[b]:"changed",[c]:"new"}),[a,b,c]);
assert.deepEqual(changes({},previous),[a,b]);
for(const bad of [origin+"/?foo=1","https://example.org/",origin+"/../test/"])assert.throws(()=>changes({[bad]:"hash"},{}));
console.log("PASS IndexNow diff, first release, unchanged, removed and invalid URLs");
