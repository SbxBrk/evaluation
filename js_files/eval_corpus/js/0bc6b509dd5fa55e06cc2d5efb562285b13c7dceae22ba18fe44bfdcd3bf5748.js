
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return typeof f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);