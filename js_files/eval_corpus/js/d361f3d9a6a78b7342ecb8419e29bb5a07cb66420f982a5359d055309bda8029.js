
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ["object","number"];
FuzzerInjectionPoint(2);
const t1 = constructor(v2, v2, "object").Intl.ListFormat;
FuzzerInjectionPoint(3);
new t1(v2);
FuzzerInjectionPoint(4);