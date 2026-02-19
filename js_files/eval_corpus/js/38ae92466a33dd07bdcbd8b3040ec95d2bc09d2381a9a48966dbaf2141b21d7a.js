
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(2665);

const v3 = { h: v2 };

function f4(a5, a6) {

    return v2;

}

const v9 = [v3];

new Worker(f4, { arguments: v9, type: "function" });