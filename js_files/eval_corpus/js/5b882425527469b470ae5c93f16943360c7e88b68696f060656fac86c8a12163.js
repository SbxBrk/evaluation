
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\11/msgiy;
FuzzerInjectionPoint(2);
with (v0) {
FuzzerInjectionPoint(3);
    try { source(v0, v0); } catch (e) {}
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);