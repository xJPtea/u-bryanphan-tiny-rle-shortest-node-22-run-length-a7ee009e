let f=require("fs"),d="/input/",[i]=f.readdirSync(d),s=f.readFileSync(d+i,"utf8").replace(/^.*\n/,"").replace(/(.)\1*/g,m=>m.length+m[0])
f.writeFileSync("/output/"+i.slice(0,-2)+"out",s)
