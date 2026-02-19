
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
with (/\11/msgiy) {
FuzzerInjectionPoint(5);
    f0();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);