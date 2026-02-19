
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    this.console.trace();
FuzzerInjectionPoint(3);
    return RegExp;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(RegExp);
FuzzerInjectionPoint(6);