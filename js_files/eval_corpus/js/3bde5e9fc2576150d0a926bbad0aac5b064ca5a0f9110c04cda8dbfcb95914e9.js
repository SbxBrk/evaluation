
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    new Int8Array(536870889);

    Symbol(10);

    return Int8Array;

}

const v12 = { type: "function" };

const v13 = new Worker(f1, v12);

v13.getMessage(v12, v13, f1);