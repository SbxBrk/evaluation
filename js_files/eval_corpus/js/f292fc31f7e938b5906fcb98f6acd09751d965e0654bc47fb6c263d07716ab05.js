
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(4096);

function f3(a4, a5, a6) {

    return a5;

}

const v9 = [v2];

new Worker(f3, { arguments: v9, type: "function" });