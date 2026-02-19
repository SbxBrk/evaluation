
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f13(a14, a15) {
FuzzerInjectionPoint(2);
    const v17 = Symbol.toPrimitive;
FuzzerInjectionPoint(3);
    delete v17[v17];
FuzzerInjectionPoint(4);
    return v17;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);