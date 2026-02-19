
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    new SharedArrayBuffer(-2);
FuzzerInjectionPoint(3);
} catch(e3) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);