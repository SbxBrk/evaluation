
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    v0.o(v0);
FuzzerInjectionPoint(4);
} catch(e2) {
FuzzerInjectionPoint(5);
    e2.stack = e2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);