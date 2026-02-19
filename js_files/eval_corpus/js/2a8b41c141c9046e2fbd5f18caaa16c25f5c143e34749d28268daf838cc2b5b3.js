
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(2734);

const v3 = Array.from(v2);

function f4(a5, a6, a7) {

    return a7;

}

const v10 = [v2,Worker,v3];

new Worker(f4, { arguments: v10, type: "function" });