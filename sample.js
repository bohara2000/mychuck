/**
 * Sample JavaScript file for testing repository operations.
 */

function helloWorld() {
    console.log("Hello from mychuck test repository!");
}

function addNumbers(a, b) {
    return a + b;
}

// Main execution
if (require.main === module) {
    helloWorld();
    const result = addNumbers(5, 3);
    console.log(`5 + 3 = ${result}`);
}

module.exports = { helloWorld, addNumbers };
