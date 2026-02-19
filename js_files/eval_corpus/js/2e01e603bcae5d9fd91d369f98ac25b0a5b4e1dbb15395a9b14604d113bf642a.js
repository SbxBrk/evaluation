
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const t1 = d8.test.FastCAPI;
FuzzerInjectionPoint(3);
    const v3 = new t1();
FuzzerInjectionPoint(4);
    v3.fast_attribute = v3;
FuzzerInjectionPoint(5);
} catch(e4) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);