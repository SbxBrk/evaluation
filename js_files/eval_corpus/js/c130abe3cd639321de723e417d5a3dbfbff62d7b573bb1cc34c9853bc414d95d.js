
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = this.console;
FuzzerInjectionPoint(3);
    v6.trace(a3, a2, v6);
FuzzerInjectionPoint(4);
    return Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0());
FuzzerInjectionPoint(7);