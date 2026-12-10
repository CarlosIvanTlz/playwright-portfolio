import { testCases, TestCase } from './02-data';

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


const tc2 = testCases.find(tc => tc.id === 'TC-02');
const tc9 = testCases.find(tc => tc.id === 'TC-09');
const anyFail = testCases.some(tc => tc.status === 'FAIL');
const allPass = testCases.every(tc => tc.status === 'PASS');

console.log(tc2?.title);
console.log(tc9);
console.log(anyFail);
console.log(allPass);

function passRate(cases: TestCase[]): number {
  const passCount = cases.filter(tc => tc.status === 'PASS').length;
  const total = cases.length;          // ¿cuántos hay en cases?
  return (passCount / total) * 100;  
             // (passCount ÷ total) × 100

}
function failRate(cases: TestCase[]): number {
  const failCount = cases.filter(tc => tc.status === 'FAIL').length;
  const total = cases.length;          // ¿cuántos hay en cases?
  return (failCount / total) * 100;  
}


console.log(passRate(testCases));  
console.log(failRate(testCases));   // debe dar 25 // 25

const onlyFails = testCases.filter(tc => tc.status === 'FAIL');
console.log(passRate(onlyFails));   // 0
console.log(failRate(onlyFails));   // 100