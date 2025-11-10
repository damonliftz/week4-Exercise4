function validateInput(input, { required = true, type = ' text', minLength = 1, maxLength = 100} = {} ) {
    const trimmed = input.trim();

    if (required & trimmed === '') return { isValid: false, error: 'Input is required.' };
    if (trimmed.length < minLength) return { isValid: false, error: 'Minimum length is 1.' };
    if (trimmed.length > maxLength) return { isvalid: false, error: 'Maximum length is 100.' };
    
    if (type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmed)) return {isValid: false, error: 'Invalid email format.' };

    }
    return {isValid: true, error: null};
}
function demoErrors(input) {
  try {
    if (typeof input !== 'string') {
      throw new TypeError('Input must be a string.');
    }

    if (input.length === 0) {
      throw new RangeError('Input cannot be empty.');
    }

    if (input.includes('!')) {
      throw new SyntaxError('Input contains invalid character "!".');
    }

    return 'Input is valid.';
  } catch (error) {
    return `Error: ${error.name} - ${error.message}`;
  }
}
const stringHelpers = {
  capitalize: str => str.charAt(0).toUpperCase() + str.slice(1),
  toCamelCase: str => str.replace(/[-_](.)/g, (_, c) => c.toUpperCase()),
  reverse: str => [...str].reverse().join(''),
  truncate: (str, length) => str.length > length ? str.slice(0, length) + '...' : str,
  isPalindrome: str => {
    const clean = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return clean === [...clean].reverse().join('');
  }
};
const arrayHelpers = {
  unique: arr => [...new Set(arr)],
  flatten: arr => arr.flat(Infinity),
  chunk: (arr, size) => Array.from({ length: Math.ceil(arr.length / size) }, (_, i) => arr.slice(i * size, i * size + size)),
  intersection: (a, b) => a.filter(x => b.includes(x)),
  difference: (a, b) => a.filter(x => !b.includes(x))
};

console.log(validateInput("  aidendamon16@gmail.com  ", { type: "email" }));
console.log(validateInput("   ", { required: true }));
console.log(validateInput("abc", { minLength: 5 }));
console.log(demoErrors("Hello World")); 
console.log(demoErrors(123)); 
console.log(demoErrors("")); 
console.log(demoErrors("Hi!")); 
console.log(stringHelpers.capitalize("Hello"));      
console.log(stringHelpers.toCamelCase("my-name is"));    
console.log(stringHelpers.reverse("nediA"));          
console.log(stringHelpers.truncate("This is long", 5)); 
console.log(stringHelpers.isPalindrome("Racecar"));   
console.log(arrayHelpers.unique([1, 2, 2, 3]));        
console.log(arrayHelpers.flatten([1, [2, [3]]]));      
console.log(arrayHelpers.chunk([1, 2, 3, 4], 2));       
console.log(arrayHelpers.intersection([1, 2], [2, 3])); 
console.log(arrayHelpers.difference([1, 2], [2, 3]));   



