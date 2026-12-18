import {test} from 'node:test'
import assert from 'node:assert/strict'
import {address,options} from './src/lib.js'
test('Адрес сервера',()=>{
 assert.equal(address(' localhost:8080 '),'http://localhost:8080')
 assert.equal(address('https://example.org/'),'https://example.org')
 assert.throws(()=>address('file:///'))
 assert.throws(()=>address('http://localhost/path'))
})
test('Сортировка и проверка вариантов',()=>{
 assert.deepEqual(options(['b','a']),['a','b'])
 for(const a of [[],['a'],['a','a'],Array.from({length:21},(_,i)=>i)])assert.throws(()=>options(a))
})
