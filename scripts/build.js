const fs=require('node:fs');
fs.mkdirSync('dist',{recursive:true});
for(const file of ['index.html','outdoors.html','credit-application.html','credit-application.js','Triple_C_Auto_Motorsports_Credit_Application_With_Logo.pdf']) fs.copyFileSync(file,`dist/${file}`);

fs.cpSync("assets", "dist/assets", {recursive:true});

for(const file of ["preowned-auto.html","motorsports.html","inventory.css","inventory.js","inventory-core.js","inventory-data.json"]) fs.copyFileSync(file,`dist/${file}`);

for (const file of ["hunting-inventory.html","firearms-inventory.html","outdoor-gear-inventory.html","apparel-inventory.html","outdoor-inventory.css","outdoor-inventory-data.json","outdoor-inventory.js"]) {
  fs.copyFileSync(file, `dist/${file}`);
}
