let f=require("fs"),i=f.readdirSync("/input")[0],s=f.readFileSync("/input/"+i,"utf8").replace(/(.)\1*/g,m=>m.length+m[0]).replace(/^.*\n/,"")
f.writeFileSync("/output/"+i.slice(0,-2)+"out",s)
