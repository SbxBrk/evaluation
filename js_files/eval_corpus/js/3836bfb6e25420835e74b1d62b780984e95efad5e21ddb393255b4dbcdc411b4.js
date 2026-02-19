
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    this.console.trace();
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0(f0, f0, f0, f0).toArray();
FuzzerInjectionPoint(6);