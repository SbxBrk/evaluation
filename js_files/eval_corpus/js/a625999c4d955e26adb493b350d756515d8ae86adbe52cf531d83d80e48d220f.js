
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const t1 = d8.test.FastCAPI;
FuzzerInjectionPoint(3);
    const v4 = new t1();
FuzzerInjectionPoint(4);
    v4.fast_attribute = 4294967296;
FuzzerInjectionPoint(5);
} catch(e5) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);