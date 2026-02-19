
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();

function f2() {

    return Int32Array;

}

v1.toString = f2;

v1.fuzzilli(v1);