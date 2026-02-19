
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    v0.o(v0, v0, v0, v0, v0);
FuzzerInjectionPoint(4);
} catch(e2) {
FuzzerInjectionPoint(5);
    e2.message = e2;
FuzzerInjectionPoint(6);
    try { e2.toString(v0, e2, v0, e2); } catch (e) {}
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);