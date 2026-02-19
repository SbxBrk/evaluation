
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [[2.2250738585072014e-308,-Infinity,9.422001604371111e+307,0.07590812452980578,-4.0]];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new WeakSet(v1);
FuzzerInjectionPoint(5);
const v7 = new Uint32Array(3127);
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
[f2,f9,...BigInt64Array] = f9();
FuzzerInjectionPoint(10);