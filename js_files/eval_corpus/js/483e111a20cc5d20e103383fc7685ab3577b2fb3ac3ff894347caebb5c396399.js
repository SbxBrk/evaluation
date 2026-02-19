
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    growable();
FuzzerInjectionPoint(3);
} catch(e3) {
FuzzerInjectionPoint(4);
    e3.stack = 779;
FuzzerInjectionPoint(5);
    e3.stack = e3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);