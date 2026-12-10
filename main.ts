f=require('fs'),i=f.readdirSync('/input')[0],s=''+f.readFileSync('/input/'+i),f.writeFileSync('/output/'+i.replace('in','out'),s.replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
