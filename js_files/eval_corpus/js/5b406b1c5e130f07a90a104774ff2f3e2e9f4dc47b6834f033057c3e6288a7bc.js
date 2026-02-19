
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    [...1n] ^ "g";
FuzzerInjectionPoint(3);
} catch(e4) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);