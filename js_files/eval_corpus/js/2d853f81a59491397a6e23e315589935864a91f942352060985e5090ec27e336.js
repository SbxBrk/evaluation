
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    this.console.trace();
FuzzerInjectionPoint(3);
    return this;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);
f0(f0);
FuzzerInjectionPoint(7);