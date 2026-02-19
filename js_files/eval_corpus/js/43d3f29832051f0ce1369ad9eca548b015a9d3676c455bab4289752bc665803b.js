
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(2);
    eval(`source${-4294967296}isExtensible`);
FuzzerInjectionPoint(3);
    return eval;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);