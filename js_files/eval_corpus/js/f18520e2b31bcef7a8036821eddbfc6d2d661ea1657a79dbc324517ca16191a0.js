
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    Date.prototype &= 14;
FuzzerInjectionPoint(3);
} catch(e2) {
FuzzerInjectionPoint(4);
    e2.stack;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);