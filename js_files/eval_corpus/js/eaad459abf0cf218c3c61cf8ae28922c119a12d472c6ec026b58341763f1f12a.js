
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with ("m") {
FuzzerInjectionPoint(2);
    try { length(); } catch (e) {}
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);