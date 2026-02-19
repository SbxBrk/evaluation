
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("63515").constructor.fromCodePoint("63515");

function f3(a4, a5) {

    return a5;

}

const v8 = [v2];

new Worker(f3, { arguments: v8, type: "function" });