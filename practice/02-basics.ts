export { };

const products: string[] = ['Backpack', 'Bike Light', 'Bolt T-Shirt'];

console.log(products[0]);
console.log(products[2]);
console.log(products.length);

products.push('Onesie');
console.log(products.length);
console.log(products[3]);
console.log(products[10]);


const ids: string[] = ['TC-01', 'TC-02'];
ids.push('TC-03');
console.log(ids.length);
console.log(ids[ids.length - 1]);


const testCase = {
  id: 'TC-01',
  title: 'Login with valid user',
  status: 'PASS',
};

console.log(testCase.id);
console.log(testCase.title);
console.log(`${testCase.id}: ${testCase.status}`);

testCase.status = 'FAIL';
console.log(`${testCase.id}: ${testCase.status}`);
