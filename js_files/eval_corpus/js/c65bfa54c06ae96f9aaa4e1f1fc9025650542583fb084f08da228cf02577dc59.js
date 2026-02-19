
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(17601);
FuzzerInjectionPoint(2);
v3.fill(-2.220446049250313e-16);
FuzzerInjectionPoint(3);
JSON.stringify(v3);
FuzzerInjectionPoint(4);