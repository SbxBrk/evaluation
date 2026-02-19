
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();

v1[15] = Array;

function f2(a3, a4) {

    return a4;

}

const v7 = [v1];

new Worker(f2, { arguments: v7, type: "function" });

new Uint8Array(268435439);