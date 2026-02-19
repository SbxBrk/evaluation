
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    (7).toLocaleString("536870888");
FuzzerInjectionPoint(3);
} catch(e3) {
FuzzerInjectionPoint(4);
    e3.stack;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);