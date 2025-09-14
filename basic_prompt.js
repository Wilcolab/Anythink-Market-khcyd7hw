function convertToCamelCase(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/([a-z])([A-Z])/g, '$1$2') // preserve existing camelCase
                        .replace(/[_-\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '')
                        .replace(/^([A-Z])/, (match) => match.toLowerCase());
}

// Example usage:
console.log(convertToCamelCase('lunchbreak'));      // lunchbreak
console.log(convertToCamelCase('lunch_break'));     // lunchBreak
console.log(convertToCamelCase('lunch-break'));     // lunchBreak
console.log(convertToCamelCase('LunchBreak'));      // lunchBreak
console.log(convertToCamelCase('lunch break time'));// lunchBreakTime