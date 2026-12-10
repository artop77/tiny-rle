f=require('fs'),p='/input/',i=f.readdirSync(p)[0]
f.writeFileSync('/output/'+i.replace('in','out'),(f.readFileSync(p+i)+'').replace(/\d+\n|(\w)\1*/g,(s,x)=>x?s.length+x:''))
