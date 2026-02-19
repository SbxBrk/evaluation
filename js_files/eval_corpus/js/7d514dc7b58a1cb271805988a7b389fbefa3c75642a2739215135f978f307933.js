
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-865879.4747004735];
FuzzerInjectionPoint(2);
v2[1000] = -2.220446049250313e-16;
FuzzerInjectionPoint(3);
v2.unshift(4294967296);
FuzzerInjectionPoint(4);