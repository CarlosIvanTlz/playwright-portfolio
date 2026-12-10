import { testCases } from './02-data';

console.log('--- desde 02-use ---');
console.log(`Total: ${testCases.length}`);
console.log(`Primero: ${testCases[0].id} - ${testCases[0].title}`);

const { id, title } = testCases[1];
console.log(`${id} → ${title}`);