import {readFileSync,statSync} from 'node:fs';
import {inventory} from '../src/lib/parse-stock.ts';
const units=inventory(readFileSync('stok-laptop.csv','utf8'));
for(const unit of units) if(unit.photo&&!statSync('public'+unit.photo).isFile()) throw Error(unit.sku);
console.log('Stok lokal valid, jumlah unit',units.length);
