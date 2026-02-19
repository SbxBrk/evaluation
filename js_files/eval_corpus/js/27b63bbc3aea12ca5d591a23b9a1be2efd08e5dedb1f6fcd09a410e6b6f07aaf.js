
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = [a1];

    const v6 = Symbol.iterator;

    v4[v6] = v6;

    return f0;

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage(f0);