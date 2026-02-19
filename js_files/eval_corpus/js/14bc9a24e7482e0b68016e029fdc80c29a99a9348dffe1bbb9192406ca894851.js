
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with (Date) {
FuzzerInjectionPoint(2);
    try { prototype.setTime(); } catch (e) {}
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);