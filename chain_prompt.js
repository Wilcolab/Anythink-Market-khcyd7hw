function toKebabCase(str) {
    // Trim whitespace
    str = str.trim();

    // Replace uppercase letters with hyphen + lowercase, handling consecutive uppercase
    // Also, avoid adding hyphens at the start
    const kebab = str
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2') // insert hyphen between lowercase/number and uppercase
        .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2') // handle PascalCase with consecutive uppercase
        .replace(/([A-Z]+)/g, match => '-' + match.toLowerCase()) // handle consecutive uppercase
        .replace(/^-+/, ''); // remove leading hyphens if any

    // Remove extra hyphens (e.g. if input is already kebab-case)
    return kebab
        .replace(/--+/g, '-') // collapse multiple hyphens
        .toLowerCase();
}

// Example usage:
// console.log(toKebabCase('HelloWorld')); // 'hello-world'
// console.log(toKebabCase(' someExampleText ')); // 'some-example-text'
// console.log(toKebabCase('already-kebab-case')); // 'already-kebab-case'