
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 100; v1++) {
FuzzerInjectionPoint(2);
    Array(30948);
FuzzerInjectionPoint(3);
    const t1 = constructor(30948, v1, Array, 30948).Intl.ListFormat;
FuzzerInjectionPoint(4);
    new t1();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);