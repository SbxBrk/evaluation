
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    return f1;

}

function f5(a6, a7) {

    while (30271) {

    }

    return f1;

}

new Worker(f5, { type: "function" });

const v13 = { type: "function" };

v13.flushDenormals = "function";

new Worker(f1, v13);