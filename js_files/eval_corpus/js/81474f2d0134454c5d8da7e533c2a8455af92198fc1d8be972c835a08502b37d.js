
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v4 = this.console;
FuzzerInjectionPoint(3);
    v4.trace(f1, v4);
FuzzerInjectionPoint(4);
    return -1073741824n;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(-1073741824n);
FuzzerInjectionPoint(7);