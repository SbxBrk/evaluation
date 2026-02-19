
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = [[2.2250738585072014e-308,-Infinity,9.422001604371111e+307,0.07590812452980578,-4.0]];
FuzzerInjectionPoint(4);
    new Uint8Array(1073741824);
FuzzerInjectionPoint(5);
    new WeakSet(v4);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0(F0);
FuzzerInjectionPoint(8);