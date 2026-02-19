
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = JSON.stringify;
FuzzerInjectionPoint(2);
const v3 = t0("");
FuzzerInjectionPoint(3);
v3.link(v3);
FuzzerInjectionPoint(4);