import { testCases } from "./02-data";

for (const tc of testCases){
  console.log(`${tc.id}: ${tc.status}`);
}

let passCount = 0;
for(const tc of testCases){
    if(tc.status==='PASS'){
    passCount++;
  }
}
console.log(`PASS: ${passCount}`);


const passed = testCases.filter(tc => tc.status === 'PASS');
const notPassed = testCases.filter(tc => tc.status !== 'PASS');

console.log(passed.length);
console.log(notPassed.length);
console.log(notPassed[0].id);
console.log(testCases.length);

const ids = testCases.map(tc => tc.id);
const labels = testCases.map(tc => `[${tc.status}] ${tc.title}`);
const failedIds = testCases.filter(tc => tc.status === 'FAIL').map(tc => tc.id);

console.log(ids.length);
console.log(labels[2]);
console.log(failedIds);


const statuses = testCases.map(tc => tc.status);


const todo = testCases.filter(tc => tc.status === 'TODO');


const pendingTitles = testCases.filter(tc => tc.status !== 'PASS').map(tc => tc.title);

console.log(statuses);
console.log(todo.length);
console.log(pendingTitles);