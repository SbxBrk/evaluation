
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const v2 = Array(4096);
FuzzerInjectionPoint(3);
    v2.fill(v2);
FuzzerInjectionPoint(4);
    JSON.stringify({ b: v2 });
FuzzerInjectionPoint(5);
} catch(e7) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);