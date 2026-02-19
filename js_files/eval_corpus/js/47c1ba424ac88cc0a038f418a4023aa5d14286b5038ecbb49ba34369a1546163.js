
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(2);
    (f5 + 10) + f5;
FuzzerInjectionPoint(3);
    return 10;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);