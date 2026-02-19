
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 in "toTimeString") {
FuzzerInjectionPoint(2);
    const v2 = v1.constructor;
FuzzerInjectionPoint(3);
    const v3 = new v2("toTimeString", "toTimeString", v1, v2, v2);
FuzzerInjectionPoint(4);
    v3.toJSON = v3;
FuzzerInjectionPoint(5);
    JSON.stringify(v3);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);