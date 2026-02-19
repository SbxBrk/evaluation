
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return this.console.trace(a1, a1, f0, a1);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f0(false);
FuzzerInjectionPoint(5);