
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = new Set();

    const v4 = Symbol.iterator;

    v2[v4] = v4;

    return f0;

}

const v8 = new Worker(f0, { type: "function" });

v8.getMessage();