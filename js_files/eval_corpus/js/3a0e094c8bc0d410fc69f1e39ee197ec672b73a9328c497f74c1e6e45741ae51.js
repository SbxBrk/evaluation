
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.3992655855733682];
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    v0.toLocaleString("536870888");
FuzzerInjectionPoint(4);
} catch(e3) {
FuzzerInjectionPoint(5);
    e3.stack;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);