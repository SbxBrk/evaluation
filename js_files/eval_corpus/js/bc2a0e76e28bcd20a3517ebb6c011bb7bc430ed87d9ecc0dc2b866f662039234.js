
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(12);

new Float64Array(v2);

function f5(a6, a7) {

    return a6;

}

const v11 = new Worker(f5, { type: "function" });

v11.onmessage;