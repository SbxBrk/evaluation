
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 in "toTimeString") {
FuzzerInjectionPoint(2);
    const t1 = v1.constructor;
FuzzerInjectionPoint(3);
    const v3 = new t1("toTimeString");
FuzzerInjectionPoint(4);
    JSON.stringify(v3);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);