
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = this.Float16Array;
FuzzerInjectionPoint(3);
    this.console.trace(v4);
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0.call();
FuzzerInjectionPoint(7);