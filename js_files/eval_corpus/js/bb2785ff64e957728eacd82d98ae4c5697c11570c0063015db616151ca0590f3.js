
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -1.0 !== -1.0;

function f2(a3, a4, a5) {

    return a3;

}

const v8 = [v1];

new Worker(f2, { arguments: v8, type: "function" });