// 1. Create a variable to store the result.
// 2. Set the result to 1.
// 3. Loop from 1 to n.
// 4. Multiply the result by the current number.
// 5. Return the final result.

function factorialize(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result = result * i;
  }

  return result;
}

console.log(factorialize(5));
