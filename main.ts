import*as Q from"node:fs"
let y=Q.readdirSync("/input")[0],v=Q.readFileSync("/input/"+y,"utf8");v=v.slice(v.indexOf("\n")+1).replace(/([A-Z])\1*/g,(m,c)=>m.length+c)
Q.writeFileSync("/output/"+y.slice(0,-3)+".out",v)
