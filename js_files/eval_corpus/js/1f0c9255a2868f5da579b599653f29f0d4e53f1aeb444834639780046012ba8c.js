
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v4 = this.console;
FuzzerInjectionPoint(3);
    v4.trace(this, v4, v4, v4, f1);
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(BigUint64Array);
FuzzerInjectionPoint(7);