const fs = require('fs');

let fePathLocal = `environment.ts`;
let fePathLocal1 = `environment.dev.ts`;
let fePathLocal2 = `environment.prod.ts`;
let fePathLocal3 = `environment.stage.ts`;
let fePathLocal4 = `environment.prod1.ts`;

function newFeVersion(fePath, nVer = null) {
	let content = fs.readFileSync(fePath);
	let cStr = content.toString();
	let lines = cStr.split('\n');
	let verLine = lines.find((t) => t.trim().startsWith('version:'));
	let ver = verLine.split(':')[1];
	let verClean = ver.replace("'", '');
	verClean = verClean.replace("'", '');
	verClean = verClean.replace(',', '');
	let verParts = verClean.split('.');
	let last = parseInt(verParts[1]) + 1;
	let newVer = `${verParts[0].trim()}.${last}`;
	let newVerLine = `  version:'${newVer}',`;
	let newVerxx = nVer !== null ? `  version:'${nVer}',` : newVerLine;
	let newCStr = cStr.replace(verLine, newVerxx);
	console.log('MSG 040620: =', newVerxx);
	fs.writeFileSync(fePath, newCStr);
}

let newVersion = process.argv[2] ?? null;
if (newVersion) {
	console.log(`Use version as : ${newVersion}`);
}

newFeVersion(fePathLocal, newVersion);
newFeVersion(fePathLocal1, newVersion);
newFeVersion(fePathLocal2, newVersion);
newFeVersion(fePathLocal3, newVersion);
newFeVersion(fePathLocal4, newVersion);
