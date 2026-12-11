import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
R('/input').map(f=>f.match(/\.in$/)&&W(`/output/${f.slice(0,-2)}out`,(F('/input/'+f)+'').match(/[A-Z]+/g).map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])+`
`).join``))