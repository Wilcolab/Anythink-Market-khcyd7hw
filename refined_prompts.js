/**
 * Converts a string to camelCase format.
 *
 * The function removes spaces, hyphens, and underscores, capitalizes the following character,
 * and ensures the first character is lowercase. For example, "hello_world-test" becomes "helloWorldTest".
 *
 * @param {string} s - The input string to convert.
 * @throws {Error} Throws if input is undefined, null, or not a string.
 * @returns {string} The camelCase formatted string. Returns an empty string if input is empty or whitespace.
 */

/**
 * Converts a string to dot.case format.
 *
 * The function replaces spaces, underscores, and hyphens with dots, and inserts dots between
 * lowercase and uppercase letters (camelCase to dot.case). The result is always in lowercase.
 * For example, "helloWorld_test-case" becomes "hello.world.test.case".
 *
 * @param {string} s - The input string to convert.
 * @throws {Error} Throws if input is undefined, null, or not a string.
 * @returns {string} The dot.case formatted string. Returns an empty string if input is empty or whitespace.
 */
function addNumbers(a, b) {
    if (a === undefined || b === undefined) {
        throw new Error('Both arguments must be provided.');
    }
    if (a === null || b === null) {
        throw new Error('Arguments cannot be null.');
    }
    if (typeof a !== 'number' || typeof b !== 'number' || Number.isNaN(a) || Number.isNaN(b)) {
        throw new Error('Both arguments must be valid numbers.');
    }
    return a + b;
}

function camelCase(s) {
    if (s === undefined) {
        throw new Error('Input must be provided.');
    }
    if (s === null) {
        throw new Error('Input cannot be null.');
    }
    if (typeof s !== 'string') {
        throw new Error('Input must be a string.');
    }
    if (s.trim() === '') {
        return '';
    }
    return s
        .replace(/[-_ ]+([a-zA-Z0-9])/g, (_, c) => c ? c.toUpperCase() : '')
        .replace(/^[A-Z]/, c => c.toLowerCase());
}
function dotCase(s) {
    if (s === undefined) {
        throw new Error('Input must be provided.');
    }
    if (s === null) {
        throw new Error('Input cannot be null.');
    }
    if (typeof s !== 'string') {
        throw new Error('Input must be a string.');
    }
    if (s.trim() === '') {
        return '';
    }
    return s
        .replace(/([a-z0-9])([A-Z])/g, '$1.$2') // camelCase to dot
        .replace(/[\s_-]+/g, '.')               // spaces, underscores, hyphens to dot
        .toLowerCase();
}

