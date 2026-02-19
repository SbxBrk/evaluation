
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v2 in "toTimeString") {
FuzzerInjectionPoint(2);
    const v3 = v2.constructor;
FuzzerInjectionPoint(3);
    const v4 = new v3(v3);
FuzzerInjectionPoint(4);
    (6)[v4];
FuzzerInjectionPoint(5);
    JSON.stringify(v4);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);