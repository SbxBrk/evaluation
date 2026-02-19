
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 in d8) {
FuzzerInjectionPoint(2);
    const v2 = d8[v1];
FuzzerInjectionPoint(3);
    try { v2(); } catch (e) {}
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);