
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(1815);

function f3(a4) {

    return a4;

}

const v7 = [v2];

new Worker(f3, { arguments: v7, type: "function" });