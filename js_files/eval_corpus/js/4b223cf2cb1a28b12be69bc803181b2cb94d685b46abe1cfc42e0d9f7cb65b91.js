
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const v3 = constructor().Intl;
FuzzerInjectionPoint(3);
    v3.dateStyle = constructor;
FuzzerInjectionPoint(4);
    const t3 = v3.DateTimeFormat;
FuzzerInjectionPoint(5);
    t3(536870888, v3);
FuzzerInjectionPoint(6);
} catch(e6) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);