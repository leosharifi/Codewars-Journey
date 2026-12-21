function removeSmallest(numbers) {
 if (numbers.length === 0) return [];
​
  const min = Math.min(...numbers);
  const index = numbers.indexOf(min);
​
  return numbers.filter((_, i) => i !== index);
}